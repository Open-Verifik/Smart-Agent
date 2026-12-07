import { describe, expect, it } from 'vitest';
import { isKycIncompleteError, KYC_INCOMPLETE_BRIDGE_MESSAGE } from './bridge-auth-error';

describe('bridge 409 kyc_incomplete', () => {
    it('matches an HttpErrorResponse body with code kyc_incomplete', () => {
        expect(
            isKycIncompleteError({
                status: 409,
                message: 'Http failure response for https://api.verifik.co/v2/auth/project-login: 409 OK',
                error: { code: 'kyc_incomplete', message: 'kyc_incomplete' },
            })
        ).toBe(true);
    });

    it('matches when the API puts the code on message or a string body', () => {
        expect(isKycIncompleteError({ status: 409, error: { message: 'kyc_incomplete' } })).toBe(true);
        expect(isKycIncompleteError({ status: 409, error: 'kyc_incomplete' })).toBe(true);
    });

    it('does not treat other 409s or the HTTP status line as kyc_incomplete', () => {
        expect(
            isKycIncompleteError({
                status: 409,
                message: 'Http failure response for https://api.verifik.co/v2/auth/project-login: 409 OK',
                error: { code: 'conflict', message: 'email_taken' },
            })
        ).toBe(false);
        expect(isKycIncompleteError({ status: 401, error: { code: 'kyc_incomplete' } })).toBe(false);
    });

    it('uses the document-verification copy instead of Auth Failed', () => {
        expect(KYC_INCOMPLETE_BRIDGE_MESSAGE).toBe(
            'Completa la verificación de tu documento para continuar'
        );
    });
});
