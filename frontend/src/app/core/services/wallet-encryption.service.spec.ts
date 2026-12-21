// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bytesToBase64Url } from 'app/core/security/webauthn-assertion.util';
import { WalletEncryptionService } from './wallet-encryption.service';

const PRIVATE_KEY = '0x' + '11'.repeat(32);
const WALLET_ADDRESS = '0x9858effd232b4033e47d90003d41ec34ecaeda94';
const PIN = '123456';
const LEGACY_PASSKEY_SALT = new Uint8Array([
    0x73, 0x6d, 0x61, 0x72, 0x74, 0x2d, 0x61, 0x67, 0x65, 0x6e, 0x74, 0x2d, 0x77, 0x61, 0x6c, 0x6c,
]);

function bytesToBase64(bytes: Uint8Array): string {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

async function sha256(data: Uint8Array): Promise<Uint8Array> {
    return new Uint8Array(await crypto.subtle.digest('SHA-256', data as BufferSource));
}

async function buildAuthenticatorData(flags = 0x05): Promise<Uint8Array> {
    const rpIdHash = await sha256(new TextEncoder().encode(window.location.hostname));
    const authenticatorData = new Uint8Array(37);
    authenticatorData.set(rpIdHash, 0);
    authenticatorData[32] = flags;
    return authenticatorData;
}

function clientDataJSON(challenge: BufferSource, type: 'webauthn.get' | 'webauthn.create'): ArrayBuffer {
    const challengeBytes = challenge instanceof Uint8Array ? challenge : new Uint8Array(challenge as ArrayBuffer);
    return new TextEncoder().encode(
        JSON.stringify({
            type,
            challenge: bytesToBase64Url(challengeBytes),
            origin: window.location.origin,
        }),
    ).buffer;
}

describe('WalletEncryptionService', () => {
    let service: WalletEncryptionService;
    const credentialId = new Uint8Array(16).fill(9);
    const prfOutput = new Uint8Array(32).fill(5);

    beforeEach(() => {
        localStorage.clear();
        localStorage.setItem('x402_agent_address', WALLET_ADDRESS);
        service = new WalletEncryptionService();
        (window as unknown as { PublicKeyCredential: unknown }).PublicKeyCredential = function PublicKeyCredential() {};

        Object.defineProperty(navigator, 'credentials', {
            configurable: true,
            value: {
                create: vi.fn(),
                get: vi.fn(),
            },
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        localStorage.clear();
    });

    async function mockPasskeyCeremony(options?: {
        prf?: Uint8Array | null;
        flags?: number;
        rawId?: Uint8Array;
        challengeMutator?: (challenge: Uint8Array) => Uint8Array;
    }): Promise<void> {
        const authenticatorData = await buildAuthenticatorData(options?.flags ?? 0x05);
        const rawId = options?.rawId ?? credentialId;
        const prf = options?.prf === undefined ? prfOutput : options.prf;

        (navigator.credentials.create as ReturnType<typeof vi.fn>).mockImplementation(async () => {
            return {
                type: 'public-key',
                rawId: rawId.buffer,
                getClientExtensionResults: () => ({ prf: { enabled: true } }),
            };
        });

        (navigator.credentials.get as ReturnType<typeof vi.fn>).mockImplementation(
            async ({ publicKey }: { publicKey: PublicKeyCredentialRequestOptions }) => {
                const challenge =
                    publicKey.challenge instanceof Uint8Array
                        ? publicKey.challenge
                        : new Uint8Array(publicKey.challenge as ArrayBuffer);
                const usedChallenge = options?.challengeMutator
                    ? options.challengeMutator(challenge)
                    : challenge;
                return {
                    type: 'public-key',
                    rawId: rawId.buffer,
                    response: {
                        clientDataJSON: clientDataJSON(usedChallenge, 'webauthn.get'),
                        authenticatorData: authenticatorData.buffer,
                    },
                    getClientExtensionResults: () =>
                        prf ? { prf: { results: { first: prf.buffer } } } : {},
                };
            },
        );
    }

    it('wraps a passkey wallet with PRF output rather than the credential ID', async () => {
        await mockPasskeyCeremony();
        await expect(service.encryptWithPasskeys(PRIVATE_KEY)).resolves.toBe(true);

        const stored = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(stored.v).toBe(2);
        expect(stored.method).toBe('passkey-prf');
        expect(stored.kdf).toBe('hkdf-sha256');
        expect(stored.salt).toBeTruthy();
        expect(stored.prfSalt).toBeTruthy();
        expect(stored.ciphertext).toBeTruthy();
        expect(JSON.stringify(stored)).not.toContain(PRIVATE_KEY);

        await expect(service.decryptWithPasskeys()).resolves.toBe(PRIVATE_KEY);
    });

    it('refuses passkey wrapping when the authenticator does not return PRF output', async () => {
        await mockPasskeyCeremony({ prf: null });
        await expect(service.encryptWithPasskeys(PRIVATE_KEY)).resolves.toBe(false);
        expect(localStorage.getItem('x402_agent_pk_encrypted')).toBeNull();
    });

    it('rejects passkey decrypt when the assertion challenge does not match', async () => {
        await mockPasskeyCeremony();
        await service.encryptWithPasskeys(PRIVATE_KEY);

        await mockPasskeyCeremony({
            challengeMutator: () => new Uint8Array(32).fill(1),
        });
        await expect(service.decryptWithPasskeys()).resolves.toBeNull();
    });

    it('rejects passkey decrypt when rawId does not match the stored credential', async () => {
        await mockPasskeyCeremony();
        await service.encryptWithPasskeys(PRIVATE_KEY);

        await mockPasskeyCeremony({ rawId: new Uint8Array(16).fill(2) });
        await expect(service.decryptWithPasskeys()).resolves.toBeNull();
    });

    it('rejects passkey decrypt when UV is not set', async () => {
        await mockPasskeyCeremony();
        await service.encryptWithPasskeys(PRIVATE_KEY);

        await mockPasskeyCeremony({ flags: 0x01 });
        await expect(service.decryptWithPasskeys()).resolves.toBeNull();
    });

    it('does not unwrap a passkey wallet from localStorage credential ID alone', async () => {
        await mockPasskeyCeremony();
        await service.encryptWithPasskeys(PRIVATE_KEY);

        const storedCredentialId = localStorage.getItem('x402_credential_id');
        expect(storedCredentialId).toBeTruthy();

        (navigator.credentials.get as ReturnType<typeof vi.fn>).mockResolvedValue({
            type: 'public-key',
            rawId: credentialId.buffer,
        });
        await expect(service.decryptWithPasskeys()).resolves.toBeNull();
    });

    it('migrates a legacy credential-ID wrapped wallet after a verified assertion', async () => {
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            credentialId as BufferSource,
            { name: 'PBKDF2' },
            false,
            ['deriveKey'],
        );
        const legacyKey = await crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: LEGACY_PASSKEY_SALT as BufferSource,
                iterations: 100000,
                hash: 'SHA-256',
            },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ciphertext = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            legacyKey,
            new TextEncoder().encode(PRIVATE_KEY),
        );

        localStorage.setItem(
            'x402_agent_pk_encrypted',
            JSON.stringify({
                iv: bytesToBase64(iv),
                ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
            }),
        );
        localStorage.setItem('x402_encryption_method', 'passkey');
        localStorage.setItem('x402_credential_id', bytesToBase64(credentialId));

        await mockPasskeyCeremony();
        await expect(service.decryptWithPasskeys()).resolves.toBe(PRIVATE_KEY);

        const migrated = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(migrated.v).toBe(2);
        expect(migrated.method).toBe('passkey-prf');
        await expect(service.decryptWithPasskeys()).resolves.toBe(PRIVATE_KEY);
    });

    it('round-trips a PIN-wrapped wallet with Argon2id and a random salt', async () => {
        await expect(service.encryptWithPIN(PRIVATE_KEY, PIN)).resolves.toBe(true);
        const stored = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(stored.v).toBe(2);
        expect(stored.method).toBe('pin');
        expect(stored.kdf).toBe('argon2id');
        expect(stored.salt).toBeTruthy();
        expect(stored.lock?.mac).toBeTruthy();

        await expect(service.decryptWithPIN(PIN)).resolves.toBe(PRIVATE_KEY);
        await expect(service.decryptWithPIN('000000')).resolves.toBeNull();
    });

    it('backs off after repeated PIN failures and keeps the counter across reloads', async () => {
        await service.encryptWithPIN(PRIVATE_KEY, PIN);

        await expect(service.decryptWithPIN('000000')).resolves.toBeNull();
        await expect(service.decryptWithPIN('000000')).resolves.toBeNull();
        await expect(service.decryptWithPIN('000000')).resolves.toBeNull();

        const stored = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(stored.lock.failedAttempts).toBe(3);
        expect(stored.lock.nextAttemptAt).toBeGreaterThan(Date.now());
        expect(service.getPinLockRemainingMs()).toBeGreaterThan(0);

        const reloaded = new WalletEncryptionService();
        expect(reloaded.getPinLockRemainingMs()).toBeGreaterThan(0);
        await expect(reloaded.decryptWithPIN(PIN)).resolves.toBeNull();
    });

    it('fails closed when PIN lock state is tampered with', async () => {
        await service.encryptWithPIN(PRIVATE_KEY, PIN);
        await expect(service.decryptWithPIN('000000')).resolves.toBeNull();

        const stored = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(stored.lock.failedAttempts).toBe(1);
        stored.lock.failedAttempts = 0;
        stored.lock.nextAttemptAt = 0;
        localStorage.setItem('x402_agent_pk_encrypted', JSON.stringify(stored));

        await expect(service.decryptWithPIN(PIN)).resolves.toBeNull();
    });

    it('fails closed when PIN lock state is removed', async () => {
        await service.encryptWithPIN(PRIVATE_KEY, PIN);
        const stored = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        delete stored.lock;
        localStorage.setItem('x402_agent_pk_encrypted', JSON.stringify(stored));

        await expect(service.decryptWithPIN(PIN)).resolves.toBeNull();
    });

    it('migrates a legacy PBKDF2 PIN wallet on successful unlock', async () => {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const pinBuffer = new TextEncoder().encode(PIN);
        const keyMaterial = await crypto.subtle.importKey(
            'raw',
            pinBuffer as BufferSource,
            { name: 'PBKDF2' },
            false,
            ['deriveKey'],
        );
        const legacyKey = await crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: salt as BufferSource,
                iterations: 100000,
                hash: 'SHA-256',
            },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ciphertext = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            legacyKey,
            new TextEncoder().encode(PRIVATE_KEY),
        );

        localStorage.setItem(
            'x402_agent_pk_encrypted',
            JSON.stringify({
                iv: bytesToBase64(iv),
                ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
            }),
        );
        localStorage.setItem('x402_encryption_method', 'pin');
        localStorage.setItem('x402_encryption_salt', bytesToBase64(salt));

        await expect(service.decryptWithPIN(PIN)).resolves.toBe(PRIVATE_KEY);
        const migrated = JSON.parse(localStorage.getItem('x402_agent_pk_encrypted') || '{}');
        expect(migrated.v).toBe(2);
        expect(migrated.kdf).toBe('argon2id');
        await expect(service.decryptWithPIN(PIN)).resolves.toBe(PRIVATE_KEY);
    });
});
