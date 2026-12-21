import { Injectable } from '@angular/core';
import { argon2id } from 'hash-wasm';
import {
    extractPrfOutput,
    timingSafeEqual,
    verifyWebAuthnAssertion,
} from 'app/core/security/webauthn-assertion.util';

/**
 * Wallet private-key wrapping.
 *
 * Passkey mode derives the AES wrapping key from the WebAuthn PRF extension
 * (authenticator-produced hmac-secret output). The credential ID is treated as
 * a public identifier and is bound into AES-GCM AAD together with the wallet
 * address. Browsers or authenticators that cannot produce a PRF output cannot
 * create a passkey-wrapped wallet; callers should fall back to PIN mode.
 *
 * PIN mode uses Argon2id, a per-wallet random salt, AES-GCM AAD, and a
 * persisted failure counter with exponential backoff.
 *
 * Legacy records (credential-ID PBKDF2 wrapping, or PBKDF2 PIN wrapping) are
 * still readable after a successful unlock and are immediately re-encrypted
 * with the current scheme.
 */

const RECORD_VERSION = 2;
const AES_IV_BYTES = 12;
const SALT_BYTES = 16;
const PRF_SALT_BYTES = 32;
const LOCK_KEY_BYTES = 32;
const PIN_PATTERN = /^\d{6}$/;
const ARGON2_MEMORY_KIB = 19456;
const ARGON2_ITERATIONS = 2;
const ARGON2_PARALLELISM = 1;
const ARGON2_HASH_LENGTH = 32;
const PIN_BACKOFF_START_ATTEMPTS = 3;
const PIN_BACKOFF_CAP_MS = 15 * 60 * 1000;
const LEGACY_PBKDF2_ITERATIONS = 100000;
const LEGACY_PASSKEY_SALT = new Uint8Array([
    0x73, 0x6d, 0x61, 0x72, 0x74, 0x2d, 0x61, 0x67, 0x65, 0x6e, 0x74, 0x2d, 0x77, 0x61, 0x6c, 0x6c,
]);

type EncryptionMethod = 'passkey' | 'pin';
type RecordMethod = 'passkey-prf' | 'pin';

interface PinLockState {
    failedAttempts: number;
    nextAttemptAt: number;
    mac: string;
}

interface WalletRecordV2 {
    v: 2;
    method: RecordMethod;
    iv: string;
    ciphertext: string;
    salt: string;
    walletAddress: string;
    credentialId?: string;
    prfSalt?: string;
    kdf: 'hkdf-sha256' | 'argon2id';
    argon2?: {
        memorySize: number;
        iterations: number;
        parallelism: number;
        hashLength: number;
    };
    lockKey?: string;
    lock?: PinLockState;
}

interface LegacyEncryptedPayload {
    iv: string;
    ciphertext: string;
}

type StoredWalletRecord = WalletRecordV2 | LegacyEncryptedPayload;

interface PrfExtensionInputs {
    prf?: {
        eval?: {
            first: BufferSource;
        };
    };
}

@Injectable({
    providedIn: 'root',
})
export class WalletEncryptionService {
    private readonly STORAGE_KEY_ENCRYPTED_PK = 'x402_agent_pk_encrypted';
    private readonly STORAGE_KEY_ENCRYPTION_METHOD = 'x402_encryption_method';
    private readonly STORAGE_KEY_SALT = 'x402_encryption_salt';
    private readonly STORAGE_KEY_CREDENTIAL_ID = 'x402_credential_id';
    private readonly STORAGE_KEY_PIN_LOCK = 'x402_pin_lock';
    private readonly STORAGE_KEY_WALLET_ADDRESS = 'x402_agent_address';

    constructor() {}

    /**
     * Check if WebAuthn/Passkeys are supported
     */
    async isPasskeysSupported(): Promise<boolean> {
        return (
            window.PublicKeyCredential !== undefined && typeof window.PublicKeyCredential === 'function'
        );
    }

    /**
     * Remaining PIN lockout in milliseconds. Zero means an unlock attempt is allowed.
     */
    getPinLockRemainingMs(): number {
        const lock = this.readStandalonePinLock();
        if (!lock) {
            const record = this.readStoredRecord();
            if (this.isV2Record(record) && record.method === 'pin' && record.lock) {
                return Math.max(0, record.lock.nextAttemptAt - Date.now());
            }
            return 0;
        }
        return Math.max(0, lock.nextAttemptAt - Date.now());
    }

    /**
     * Encrypt private key using passkeys (WebAuthn PRF).
     * Returns false when the authenticator cannot produce PRF output so the
     * caller can fall back to PIN wrapping.
     */
    async encryptWithPasskeys(privateKey: string): Promise<boolean> {
        try {
            const challenge = crypto.getRandomValues(new Uint8Array(32));
            const publicKeyCredentialCreationOptions: PublicKeyCredentialCreationOptions = {
                challenge,
                rp: {
                    name: 'Smart Agent',
                    id: window.location.hostname,
                },
                user: {
                    id: crypto.getRandomValues(new Uint8Array(16)),
                    name: 'agent-wallet',
                    displayName: 'Agent Wallet',
                },
                pubKeyCredParams: [
                    { alg: -7, type: 'public-key' },
                    { alg: -257, type: 'public-key' },
                ],
                authenticatorSelection: {
                    authenticatorAttachment: 'platform',
                    requireResidentKey: false,
                    userVerification: 'required',
                },
                timeout: 60000,
                attestation: 'none',
                extensions: { prf: {} } as AuthenticationExtensionsClientInputs,
            };

            const credential = (await navigator.credentials.create({
                publicKey: publicKeyCredentialCreationOptions,
            })) as PublicKeyCredential;

            if (!credential) {
                throw new Error('Failed to create credential');
            }

            const credentialId = new Uint8Array(credential.rawId);
            const prfSalt = crypto.getRandomValues(new Uint8Array(PRF_SALT_BYTES));
            const assertion = await this.requestPasskeyAssertion(credentialId, prfSalt);
            const prfOutput = extractPrfOutput(assertion);
            if (!prfOutput) {
                throw new Error('Authenticator did not return WebAuthn PRF output');
            }

            await this.storePasskeyPrfRecord(privateKey, credentialId, prfSalt, prfOutput);
            return true;
        } catch (error) {
            console.error('Passkey encryption failed:', error);
            return false;
        }
    }

    /**
     * Decrypt private key using passkeys (WebAuthn). Verifies the assertion
     * before using authenticator-produced PRF material.
     */
    async decryptWithPasskeys(): Promise<string | null> {
        try {
            const record = this.readStoredRecord();
            const credentialIdStr = localStorage.getItem(this.STORAGE_KEY_CREDENTIAL_ID);

            if (!record || !credentialIdStr) {
                throw new Error('No encrypted data found');
            }

            const credentialId = new Uint8Array(this.base64ToArrayBuffer(credentialIdStr));
            const prfSalt =
                this.isV2Record(record) && record.prfSalt
                    ? new Uint8Array(this.base64ToArrayBuffer(record.prfSalt))
                    : crypto.getRandomValues(new Uint8Array(PRF_SALT_BYTES));

            const assertion = await this.requestPasskeyAssertion(credentialId, prfSalt);
            const prfOutput = extractPrfOutput(assertion);

            if (this.isV2Record(record)) {
                if (record.method !== 'passkey-prf') {
                    throw new Error('Stored wallet is not passkey-wrapped');
                }
                if (!prfOutput) {
                    throw new Error('Authenticator did not return WebAuthn PRF output');
                }
                return await this.decryptPasskeyPrfRecord(record, prfOutput);
            }

            const privateKey = await this.decryptLegacyPasskeyRecord(record, credentialId);
            await this.migrateLegacyPasskeyWallet(privateKey, credentialId, prfSalt, prfOutput);
            return privateKey;
        } catch (error) {
            console.error('Passkey decryption failed:', error);
            return null;
        }
    }

    /**
     * Encrypt private key using PIN (fallback method)
     */
    async encryptWithPIN(privateKey: string, pin: string): Promise<boolean> {
        try {
            if (!PIN_PATTERN.test(pin)) {
                throw new Error('PIN must be 6 digits');
            }

            await this.storePinRecord(privateKey, pin);
            return true;
        } catch (error) {
            console.error('PIN encryption failed:', error);
            return false;
        }
    }

    /**
     * Decrypt private key using PIN
     */
    async decryptWithPIN(pin: string): Promise<string | null> {
        try {
            if (!PIN_PATTERN.test(pin)) {
                throw new Error('PIN must be 6 digits');
            }

            const record = this.readStoredRecord();
            if (!record) {
                throw new Error('No encrypted data found');
            }

            await this.assertPinUnlockAllowed(record);

            try {
                let privateKey: string;
                if (this.isV2Record(record)) {
                    if (record.method !== 'pin') {
                        throw new Error('Stored wallet is not PIN-wrapped');
                    }
                    privateKey = await this.decryptPinRecord(record, pin);
                } else {
                    privateKey = await this.decryptLegacyPinRecord(record, pin);
                    await this.storePinRecord(privateKey, pin);
                }

                await this.resetPinLock(this.isV2Record(record) ? record : this.readStoredRecord());
                return privateKey;
            } catch (error) {
                await this.registerPinFailure(this.readStoredRecord() || record);
                throw error;
            }
        } catch (error) {
            console.error('PIN decryption failed:', error);
            return null;
        }
    }

    /**
     * Get the current encryption method
     */
    getEncryptionMethod(): EncryptionMethod | null {
        const stored = localStorage.getItem(this.STORAGE_KEY_ENCRYPTION_METHOD);
        if (stored === 'passkey' || stored === 'pin') {
            return stored;
        }

        const record = this.readStoredRecord();
        if (this.isV2Record(record)) {
            return record.method === 'passkey-prf' ? 'passkey' : 'pin';
        }
        return null;
    }

    /**
     * Check if wallet is encrypted
     */
    isWalletEncrypted(): boolean {
        return !!localStorage.getItem(this.STORAGE_KEY_ENCRYPTED_PK);
    }

    /**
     * Clear all encryption data (for sign out)
     */
    clearEncryptionData(): void {
        localStorage.removeItem(this.STORAGE_KEY_ENCRYPTED_PK);
        localStorage.removeItem(this.STORAGE_KEY_ENCRYPTION_METHOD);
        localStorage.removeItem(this.STORAGE_KEY_SALT);
        localStorage.removeItem(this.STORAGE_KEY_CREDENTIAL_ID);
        localStorage.removeItem(this.STORAGE_KEY_PIN_LOCK);
        localStorage.removeItem('x402_agent_pk');
    }

    private async requestPasskeyAssertion(
        credentialId: Uint8Array,
        prfSalt?: Uint8Array,
    ): Promise<PublicKeyCredential> {
        const challenge = crypto.getRandomValues(new Uint8Array(32));
        const extensions: PrfExtensionInputs | undefined = prfSalt
            ? { prf: { eval: { first: prfSalt as BufferSource } } }
            : undefined;

        const publicKeyCredentialRequestOptions: PublicKeyCredentialRequestOptions = {
            challenge,
            allowCredentials: [
                {
                    id: credentialId as BufferSource,
                    type: 'public-key',
                    transports: ['internal'],
                },
            ],
            timeout: 60000,
            userVerification: 'required',
            extensions: extensions as AuthenticationExtensionsClientInputs | undefined,
        };

        const assertion = (await navigator.credentials.get({
            publicKey: publicKeyCredentialRequestOptions,
        })) as PublicKeyCredential;

        await verifyWebAuthnAssertion({
            assertion,
            expectedChallenge: challenge,
            expectedCredentialId: credentialId,
            expectedOrigin: window.location.origin,
            expectedRpId: window.location.hostname,
        });

        return assertion;
    }

    private async storePasskeyPrfRecord(
        privateKey: string,
        credentialId: Uint8Array,
        prfSalt: Uint8Array,
        prfOutput: Uint8Array,
    ): Promise<void> {
        const walletAddress = this.getWalletAddress();
        const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
        const wrappingKey = await this.deriveKeyFromPrf(prfOutput, salt, credentialId, walletAddress);
        const aad = this.buildAad('passkey-prf', walletAddress, credentialId);
        const encrypted = await this.encryptData(privateKey, wrappingKey, aad);

        const record: WalletRecordV2 = {
            v: RECORD_VERSION,
            method: 'passkey-prf',
            iv: encrypted.iv,
            ciphertext: encrypted.ciphertext,
            salt: this.arrayBufferToBase64(salt),
            walletAddress,
            credentialId: this.arrayBufferToBase64(credentialId),
            prfSalt: this.arrayBufferToBase64(prfSalt),
            kdf: 'hkdf-sha256',
        };

        localStorage.setItem(this.STORAGE_KEY_ENCRYPTED_PK, JSON.stringify(record));
        localStorage.setItem(this.STORAGE_KEY_ENCRYPTION_METHOD, 'passkey');
        localStorage.setItem(this.STORAGE_KEY_CREDENTIAL_ID, this.arrayBufferToBase64(credentialId));
        localStorage.removeItem(this.STORAGE_KEY_SALT);
        localStorage.removeItem(this.STORAGE_KEY_PIN_LOCK);
        localStorage.removeItem('x402_agent_pk');
    }

    private async decryptPasskeyPrfRecord(
        record: WalletRecordV2,
        prfOutput: Uint8Array,
    ): Promise<string> {
        if (!record.credentialId || !record.salt) {
            throw new Error('Passkey wallet record is incomplete');
        }

        const credentialId = new Uint8Array(this.base64ToArrayBuffer(record.credentialId));
        const storedCredentialId = localStorage.getItem(this.STORAGE_KEY_CREDENTIAL_ID);
        if (
            storedCredentialId &&
            !timingSafeEqual(
                credentialId,
                new Uint8Array(this.base64ToArrayBuffer(storedCredentialId)),
            )
        ) {
            throw new Error('Stored credential ID does not match the wallet record');
        }

        const salt = new Uint8Array(this.base64ToArrayBuffer(record.salt));
        const wrappingKey = await this.deriveKeyFromPrf(
            prfOutput,
            salt,
            credentialId,
            record.walletAddress || this.getWalletAddress(),
        );
        const aad = this.buildAad(
            'passkey-prf',
            record.walletAddress || this.getWalletAddress(),
            credentialId,
        );
        return await this.decryptData(record, wrappingKey, aad);
    }

    private async decryptLegacyPasskeyRecord(
        record: LegacyEncryptedPayload,
        credentialId: Uint8Array,
    ): Promise<string> {
        const encryptionKey = await this.deriveLegacyKeyFromCredential(credentialId);
        return await this.decryptData(record, encryptionKey);
    }

    private async migrateLegacyPasskeyWallet(
        privateKey: string,
        credentialId: Uint8Array,
        prfSalt: Uint8Array,
        prfOutput: Uint8Array | null,
    ): Promise<void> {
        if (prfOutput) {
            await this.storePasskeyPrfRecord(privateKey, credentialId, prfSalt, prfOutput);
            return;
        }

        // PRF is unavailable on this authenticator. Re-wrap with a PIN so the
        // private key is no longer recoverable from the public credential ID.
        const pin =
            typeof prompt === 'function'
                ? prompt(
                      'This wallet needs a one-time security upgrade. Enter a new 6-digit PIN to keep using it:',
                  )
                : null;
        if (pin && PIN_PATTERN.test(pin)) {
            await this.storePinRecord(privateKey, pin);
        }
    }

    private async storePinRecord(privateKey: string, pin: string): Promise<void> {
        const walletAddress = this.getWalletAddress();
        const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
        const lockKey = crypto.getRandomValues(new Uint8Array(LOCK_KEY_BYTES));
        const wrappingKey = await this.deriveKeyFromPin(pin, salt);
        const aad = this.buildAad('pin', walletAddress);
        const encrypted = await this.encryptData(privateKey, wrappingKey, aad);
        const lock = await this.createPinLockState(lockKey, 0, 0);

        const record: WalletRecordV2 = {
            v: RECORD_VERSION,
            method: 'pin',
            iv: encrypted.iv,
            ciphertext: encrypted.ciphertext,
            salt: this.arrayBufferToBase64(salt),
            walletAddress,
            kdf: 'argon2id',
            argon2: {
                memorySize: ARGON2_MEMORY_KIB,
                iterations: ARGON2_ITERATIONS,
                parallelism: ARGON2_PARALLELISM,
                hashLength: ARGON2_HASH_LENGTH,
            },
            lockKey: this.arrayBufferToBase64(lockKey),
            lock,
        };

        localStorage.setItem(this.STORAGE_KEY_ENCRYPTED_PK, JSON.stringify(record));
        localStorage.setItem(this.STORAGE_KEY_ENCRYPTION_METHOD, 'pin');
        localStorage.setItem(this.STORAGE_KEY_SALT, record.salt);
        localStorage.setItem(this.STORAGE_KEY_PIN_LOCK, JSON.stringify(lock));
        localStorage.removeItem(this.STORAGE_KEY_CREDENTIAL_ID);
        localStorage.removeItem('x402_agent_pk');
    }

    private async decryptPinRecord(record: WalletRecordV2, pin: string): Promise<string> {
        const salt = new Uint8Array(this.base64ToArrayBuffer(record.salt));
        const wrappingKey = await this.deriveKeyFromPin(pin, salt, record.argon2);
        const aad = this.buildAad('pin', record.walletAddress || this.getWalletAddress());
        return await this.decryptData(record, wrappingKey, aad);
    }

    private async decryptLegacyPinRecord(record: LegacyEncryptedPayload, pin: string): Promise<string> {
        const saltStr = localStorage.getItem(this.STORAGE_KEY_SALT);
        if (!saltStr) {
            throw new Error('No encrypted data found');
        }
        const salt = new Uint8Array(this.base64ToArrayBuffer(saltStr));
        const encryptionKey = await this.deriveLegacyKeyFromPin(pin, salt);
        return await this.decryptData(record, encryptionKey);
    }

    private async deriveKeyFromPrf(
        prfOutput: Uint8Array,
        salt: Uint8Array,
        credentialId: Uint8Array,
        walletAddress: string,
    ): Promise<CryptoKey> {
        const baseKey = await crypto.subtle.importKey(
            'raw',
            prfOutput as BufferSource,
            'HKDF',
            false,
            ['deriveKey'],
        );
        const info = this.buildAad('passkey-prf', walletAddress, credentialId);
        return await crypto.subtle.deriveKey(
            {
                name: 'HKDF',
                hash: 'SHA-256',
                salt: salt as BufferSource,
                info,
            },
            baseKey,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
    }

    private async deriveKeyFromPin(
        pin: string,
        salt: Uint8Array,
        params?: WalletRecordV2['argon2'],
    ): Promise<CryptoKey> {
        const hash = await argon2id({
            password: pin,
            salt,
            iterations: params?.iterations ?? ARGON2_ITERATIONS,
            parallelism: params?.parallelism ?? ARGON2_PARALLELISM,
            memorySize: params?.memorySize ?? ARGON2_MEMORY_KIB,
            hashLength: params?.hashLength ?? ARGON2_HASH_LENGTH,
            outputType: 'binary',
        });

        return await crypto.subtle.importKey(
            'raw',
            hash as BufferSource,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
    }

    private async deriveLegacyKeyFromCredential(credentialId: Uint8Array): Promise<CryptoKey> {
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            credentialId as BufferSource,
            { name: 'PBKDF2' },
            false,
            ['deriveBits', 'deriveKey'],
        );

        return await crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: LEGACY_PASSKEY_SALT as BufferSource,
                iterations: LEGACY_PBKDF2_ITERATIONS,
                hash: 'SHA-256',
            },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
    }

    private async deriveLegacyKeyFromPin(pin: string, salt: Uint8Array): Promise<CryptoKey> {
        const pinBuffer = new TextEncoder().encode(pin);
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            pinBuffer as BufferSource,
            { name: 'PBKDF2' },
            false,
            ['deriveBits', 'deriveKey'],
        );

        return await crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: salt as BufferSource,
                iterations: LEGACY_PBKDF2_ITERATIONS,
                hash: 'SHA-256',
            },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
    }

    private buildAad(
        method: RecordMethod,
        walletAddress: string,
        credentialId?: Uint8Array,
    ): Uint8Array {
        const payload = JSON.stringify({
            v: RECORD_VERSION,
            method,
            walletAddress: (walletAddress || '').toLowerCase(),
            credentialId: credentialId ? this.arrayBufferToBase64(credentialId) : '',
        });
        return new TextEncoder().encode(payload);
    }

    private async encryptData(
        data: string,
        key: CryptoKey,
        additionalData?: Uint8Array,
    ): Promise<{ iv: string; ciphertext: string }> {
        const iv = crypto.getRandomValues(new Uint8Array(AES_IV_BYTES));
        const algorithm: AesGcmParams = { name: 'AES-GCM', iv };
        if (additionalData) {
            algorithm.additionalData = additionalData as BufferSource;
        }
        const ciphertext = await crypto.subtle.encrypt(
            algorithm,
            key,
            new TextEncoder().encode(data),
        );

        return {
            iv: this.arrayBufferToBase64(iv),
            ciphertext: this.arrayBufferToBase64(new Uint8Array(ciphertext)),
        };
    }

    private async decryptData(
        encryptedData: { iv: string; ciphertext: string },
        key: CryptoKey,
        additionalData?: Uint8Array,
    ): Promise<string> {
        const iv = this.base64ToArrayBuffer(encryptedData.iv);
        const ciphertext = this.base64ToArrayBuffer(encryptedData.ciphertext);
        const algorithm: AesGcmParams = { name: 'AES-GCM', iv };
        if (additionalData) {
            algorithm.additionalData = additionalData as BufferSource;
        }
        const decrypted = await crypto.subtle.decrypt(algorithm, key, ciphertext);
        return new TextDecoder().decode(decrypted);
    }

    private readStoredRecord(): StoredWalletRecord | null {
        const raw = localStorage.getItem(this.STORAGE_KEY_ENCRYPTED_PK);
        if (!raw) {
            return null;
        }
        try {
            return JSON.parse(raw) as StoredWalletRecord;
        } catch {
            return null;
        }
    }

    private isV2Record(record: StoredWalletRecord | null): record is WalletRecordV2 {
        return !!record && (record as WalletRecordV2).v === RECORD_VERSION;
    }

    private getWalletAddress(): string {
        return localStorage.getItem(this.STORAGE_KEY_WALLET_ADDRESS) || '';
    }

    private pinBackoffMs(failedAttempts: number): number {
        if (failedAttempts < PIN_BACKOFF_START_ATTEMPTS) {
            return 0;
        }
        const exponent = Math.min(failedAttempts - PIN_BACKOFF_START_ATTEMPTS, 10);
        return Math.min(1000 * 2 ** exponent, PIN_BACKOFF_CAP_MS);
    }

    private async createPinLockState(
        lockKey: Uint8Array,
        failedAttempts: number,
        nextAttemptAt: number,
    ): Promise<PinLockState> {
        return {
            failedAttempts,
            nextAttemptAt,
            mac: await this.macPinLock(lockKey, failedAttempts, nextAttemptAt),
        };
    }

    private async macPinLock(
        lockKey: Uint8Array,
        failedAttempts: number,
        nextAttemptAt: number,
    ): Promise<string> {
        const key = await crypto.subtle.importKey(
            'raw',
            lockKey as BufferSource,
            { name: 'HMAC', hash: 'SHA-256' },
            false,
            ['sign'],
        );
        const payload = new TextEncoder().encode(`${failedAttempts}:${nextAttemptAt}`);
        const signature = await crypto.subtle.sign('HMAC', key, payload);
        return this.arrayBufferToBase64(new Uint8Array(signature));
    }

    private async verifyPinLock(lockKey: Uint8Array, lock: PinLockState | undefined): Promise<boolean> {
        if (!lock || typeof lock.failedAttempts !== 'number' || typeof lock.nextAttemptAt !== 'number') {
            return false;
        }
        const expected = await this.macPinLock(lockKey, lock.failedAttempts, lock.nextAttemptAt);
        const actualBytes = new Uint8Array(this.base64ToArrayBuffer(lock.mac || ''));
        const expectedBytes = new Uint8Array(this.base64ToArrayBuffer(expected));
        return timingSafeEqual(actualBytes, expectedBytes);
    }

    private readStandalonePinLock(): PinLockState | null {
        const raw = localStorage.getItem(this.STORAGE_KEY_PIN_LOCK);
        if (!raw) {
            return null;
        }
        try {
            return JSON.parse(raw) as PinLockState;
        } catch {
            return null;
        }
    }

    private async assertPinUnlockAllowed(record: StoredWalletRecord): Promise<void> {
        if (this.isV2Record(record)) {
            const v2 = record;
            if (v2.method !== 'pin' || !v2.lockKey || !v2.lock) {
                throw new Error('PIN lock state is missing');
            }
            const lockKey = new Uint8Array(this.base64ToArrayBuffer(v2.lockKey));
            const intact = await this.verifyPinLock(lockKey, v2.lock);
            if (!intact) {
                throw new Error('PIN lock state was tampered with');
            }
            if (v2.lock.nextAttemptAt > Date.now()) {
                throw new Error('PIN unlock is temporarily locked');
            }
            return;
        }

        const standalone = this.readStandalonePinLock();
        if (standalone?.nextAttemptAt && standalone.nextAttemptAt > Date.now()) {
            throw new Error('PIN unlock is temporarily locked');
        }
    }

    private async registerPinFailure(record: StoredWalletRecord): Promise<void> {
        if (this.isV2Record(record)) {
            const v2 = record;
            if (v2.method !== 'pin' || !v2.lockKey) {
                return;
            }
            const lockKey = new Uint8Array(this.base64ToArrayBuffer(v2.lockKey));
            const current = (await this.verifyPinLock(lockKey, v2.lock))
                ? v2.lock!
                : { failedAttempts: 99, nextAttemptAt: Date.now() + PIN_BACKOFF_CAP_MS, mac: '' };
            const failedAttempts = current.failedAttempts + 1;
            const nextAttemptAt = Date.now() + this.pinBackoffMs(failedAttempts);
            const lock = await this.createPinLockState(lockKey, failedAttempts, nextAttemptAt);
            v2.lock = lock;
            localStorage.setItem(this.STORAGE_KEY_ENCRYPTED_PK, JSON.stringify(v2));
            localStorage.setItem(this.STORAGE_KEY_PIN_LOCK, JSON.stringify(lock));
            return;
        }

        const previous = this.readStandalonePinLock();
        const failedAttempts = (previous?.failedAttempts || 0) + 1;
        const nextAttemptAt = Date.now() + this.pinBackoffMs(failedAttempts);
        localStorage.setItem(
            this.STORAGE_KEY_PIN_LOCK,
            JSON.stringify({ failedAttempts, nextAttemptAt, mac: '' }),
        );
    }

    private async resetPinLock(record: StoredWalletRecord | null): Promise<void> {
        if (this.isV2Record(record)) {
            const v2 = record;
            if (v2.method === 'pin' && v2.lockKey) {
                const lockKey = new Uint8Array(this.base64ToArrayBuffer(v2.lockKey));
                v2.lock = await this.createPinLockState(lockKey, 0, 0);
                localStorage.setItem(this.STORAGE_KEY_ENCRYPTED_PK, JSON.stringify(v2));
                localStorage.setItem(this.STORAGE_KEY_PIN_LOCK, JSON.stringify(v2.lock));
                return;
            }
        }
        localStorage.removeItem(this.STORAGE_KEY_PIN_LOCK);
    }

    private arrayBufferToBase64(buffer: Uint8Array | ArrayBuffer): string {
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }

    private base64ToArrayBuffer(base64: string): ArrayBuffer {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes.buffer;
    }
}
