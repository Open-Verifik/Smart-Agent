/**
 * Client-side WebAuthn assertion checks used before unwrapping a wallet key.
 * These checks bind the authenticator response to the freshly generated
 * challenge, the stored credential ID, and user-presence / user-verification.
 */

export class WebAuthnAssertionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'WebAuthnAssertionError';
    }
}

export interface WebAuthnAssertionExpectation {
    assertion: PublicKeyCredential | null | undefined;
    expectedChallenge: Uint8Array;
    expectedCredentialId: Uint8Array;
    expectedOrigin: string;
    expectedRpId: string;
}

interface ParsedClientData {
    type?: string;
    challenge?: string;
    origin?: string;
}

const AUTH_DATA_MIN_LENGTH = 37;
const FLAG_USER_PRESENT = 0x01;
const FLAG_USER_VERIFIED = 0x04;

export function bytesToBase64Url(bytes: Uint8Array): string {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function normalizeBase64Url(value: string): string {
    return value.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
    if (a.byteLength !== b.byteLength) {
        return false;
    }
    let diff = 0;
    for (let i = 0; i < a.byteLength; i++) {
        diff |= a[i] ^ b[i];
    }
    return diff === 0;
}

export async function sha256Bytes(data: Uint8Array): Promise<Uint8Array> {
    const digest = await crypto.subtle.digest('SHA-256', data as BufferSource);
    return new Uint8Array(digest);
}

export function extractPrfOutput(credential: PublicKeyCredential | null | undefined): Uint8Array | null {
    if (!credential || typeof credential.getClientExtensionResults !== 'function') {
        return null;
    }

    const extensions = credential.getClientExtensionResults() as {
        prf?: { results?: { first?: BufferSource } };
    };
    const first = extensions?.prf?.results?.first;
    if (!first) {
        return null;
    }

    const bytes = first instanceof Uint8Array ? first : new Uint8Array(first as ArrayBuffer);
    return bytes.byteLength >= 32 ? bytes : null;
}

export async function verifyWebAuthnAssertion(
    expectation: WebAuthnAssertionExpectation,
): Promise<void> {
    const { assertion, expectedChallenge, expectedCredentialId, expectedOrigin, expectedRpId } =
        expectation;

    if (!assertion || assertion.type !== 'public-key') {
        throw new WebAuthnAssertionError('WebAuthn assertion is missing');
    }

    const rawId = new Uint8Array(assertion.rawId);
    if (!timingSafeEqual(rawId, expectedCredentialId)) {
        throw new WebAuthnAssertionError('WebAuthn credential ID mismatch');
    }

    const response = assertion.response as AuthenticatorAssertionResponse | undefined;
    if (!response?.clientDataJSON || !response?.authenticatorData) {
        throw new WebAuthnAssertionError('WebAuthn assertion response is incomplete');
    }

    let clientData: ParsedClientData;
    try {
        clientData = JSON.parse(new TextDecoder().decode(response.clientDataJSON)) as ParsedClientData;
    } catch {
        throw new WebAuthnAssertionError('WebAuthn clientDataJSON is invalid');
    }

    if (clientData.type !== 'webauthn.get') {
        throw new WebAuthnAssertionError('WebAuthn clientData type mismatch');
    }

    const expectedChallengeB64 = bytesToBase64Url(expectedChallenge);
    const actualChallengeB64 = normalizeBase64Url(String(clientData.challenge || ''));
    if (!actualChallengeB64 || actualChallengeB64 !== expectedChallengeB64) {
        throw new WebAuthnAssertionError('WebAuthn challenge mismatch');
    }

    if (clientData.origin !== expectedOrigin) {
        throw new WebAuthnAssertionError('WebAuthn origin mismatch');
    }

    const authenticatorData = new Uint8Array(response.authenticatorData);
    if (authenticatorData.byteLength < AUTH_DATA_MIN_LENGTH) {
        throw new WebAuthnAssertionError('WebAuthn authenticatorData is too short');
    }

    const rpIdHash = authenticatorData.slice(0, 32);
    const expectedRpIdHash = await sha256Bytes(new TextEncoder().encode(expectedRpId));
    if (!timingSafeEqual(rpIdHash, expectedRpIdHash)) {
        throw new WebAuthnAssertionError('WebAuthn RP ID hash mismatch');
    }

    const flags = authenticatorData[32];
    if ((flags & FLAG_USER_PRESENT) === 0) {
        throw new WebAuthnAssertionError('WebAuthn user-presence flag is not set');
    }
    if ((flags & FLAG_USER_VERIFIED) === 0) {
        throw new WebAuthnAssertionError('WebAuthn user-verification flag is not set');
    }
}
