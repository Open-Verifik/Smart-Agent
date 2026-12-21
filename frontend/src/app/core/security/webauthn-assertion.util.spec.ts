import { describe, expect, it } from 'vitest';
import {
    bytesToBase64Url,
    extractPrfOutput,
    verifyWebAuthnAssertion,
    WebAuthnAssertionError,
} from './webauthn-assertion.util';

const textEncoder = new TextEncoder();

async function sha256(data: Uint8Array): Promise<Uint8Array> {
    return new Uint8Array(await crypto.subtle.digest('SHA-256', data as BufferSource));
}

async function buildAssertion(options: {
    challenge: Uint8Array;
    credentialId: Uint8Array;
    origin?: string;
    rpId?: string;
    flags?: number;
    type?: string;
    challengeOverride?: string;
    rawId?: Uint8Array;
}): Promise<PublicKeyCredential> {
    const rpId = options.rpId ?? 'localhost';
    const origin = options.origin ?? 'http://localhost';
    const flags = options.flags ?? 0x05;
    const rpIdHash = await sha256(textEncoder.encode(rpId));
    const authenticatorData = new Uint8Array(37);
    authenticatorData.set(rpIdHash, 0);
    authenticatorData[32] = flags;

    const clientDataJSON = textEncoder.encode(
        JSON.stringify({
            type: options.type ?? 'webauthn.get',
            challenge: options.challengeOverride ?? bytesToBase64Url(options.challenge),
            origin,
        }),
    );

    return {
        type: 'public-key',
        rawId: (options.rawId ?? options.credentialId).buffer,
        response: {
            clientDataJSON: clientDataJSON.buffer,
            authenticatorData: authenticatorData.buffer,
        },
        getClientExtensionResults: () => ({}),
    } as unknown as PublicKeyCredential;
}

describe('verifyWebAuthnAssertion', () => {
    const challenge = new Uint8Array(32).fill(7);
    const credentialId = new Uint8Array(16).fill(3);

    it('accepts a matching assertion with UP and UV flags', async () => {
        const assertion = await buildAssertion({ challenge, credentialId });
        await expect(
            verifyWebAuthnAssertion({
                assertion,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).resolves.toBeUndefined();
    });

    it('rejects a mismatched challenge', async () => {
        const assertion = await buildAssertion({
            challenge,
            credentialId,
            challengeOverride: bytesToBase64Url(new Uint8Array(32).fill(9)),
        });
        await expect(
            verifyWebAuthnAssertion({
                assertion,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).rejects.toBeInstanceOf(WebAuthnAssertionError);
    });

    it('rejects a mismatched credential ID', async () => {
        const assertion = await buildAssertion({
            challenge,
            credentialId,
            rawId: new Uint8Array(16).fill(4),
        });
        await expect(
            verifyWebAuthnAssertion({
                assertion,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).rejects.toThrow(/credential ID mismatch/);
    });

    it('rejects assertions missing the user-verification flag', async () => {
        const assertion = await buildAssertion({ challenge, credentialId, flags: 0x01 });
        await expect(
            verifyWebAuthnAssertion({
                assertion,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).rejects.toThrow(/user-verification/);
    });

    it('rejects assertions missing the user-presence flag', async () => {
        const assertion = await buildAssertion({ challenge, credentialId, flags: 0x04 });
        await expect(
            verifyWebAuthnAssertion({
                assertion,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).rejects.toThrow(/user-presence/);
    });

    it('rejects a merely truthy assertion object', async () => {
        await expect(
            verifyWebAuthnAssertion({
                assertion: { id: 'not-a-real-assertion' } as unknown as PublicKeyCredential,
                expectedChallenge: challenge,
                expectedCredentialId: credentialId,
                expectedOrigin: 'http://localhost',
                expectedRpId: 'localhost',
            }),
        ).rejects.toBeInstanceOf(WebAuthnAssertionError);
    });
});

describe('extractPrfOutput', () => {
    it('returns PRF bytes when the extension result is present', () => {
        const first = new Uint8Array(32).fill(11);
        const credential = {
            getClientExtensionResults: () => ({ prf: { results: { first: first.buffer } } }),
        } as unknown as PublicKeyCredential;
        expect(extractPrfOutput(credential)).toEqual(first);
    });

    it('returns null when PRF output is missing', () => {
        const credential = {
            getClientExtensionResults: () => ({}),
        } as unknown as PublicKeyCredential;
        expect(extractPrfOutput(credential)).toBeNull();
    });
});
