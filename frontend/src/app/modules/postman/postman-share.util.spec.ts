import { describe, expect, it } from 'vitest';
import { buildSafePostmanCurl, formatHumanReadableKey } from './postman-share.util';
import { ApiEndpoint } from './postman.types';

describe('postman-share.util', () => {
    it('formats camelCase and snake_case keys into human-readable labels', () => {
        expect(formatHumanReadableKey('fullName')).toBe('Full Name');
        expect(formatHumanReadableKey('documentNumber')).toBe('Document Number');
        expect(formatHumanReadableKey('first_name')).toBe('First name');
        expect(formatHumanReadableKey('soatStatus')).toBe('Soat Status');
        expect(formatHumanReadableKey('PDFUrl')).toBe('PDF Url');
        expect(formatHumanReadableKey('')).toBe('');
    });

    it('redacts bearer tokens and secret headers when building a shareable cURL snippet', () => {
        const ep: ApiEndpoint = {
            id: 'co-cedula',
            label: 'Colombian Citizen',
            code: 'colombia_api_identity_lookup',
            method: 'GET',
            url: 'https://api.verifik.co/v2/co/cedula',
            headers: [
                { key: 'Accept', value: 'application/json' },
                { key: 'Authorization', value: 'Bearer eyJhbGciOiJIUzI1NiJ9.REAL_SECRET_JWT' },
                { key: 'X-Api-Key', value: 'sk_live_123456' },
            ],
            params: [
                { key: 'documentType', value: 'CC', type: 'string', required: true },
                { key: 'documentNumber', value: '1020304050', type: 'string', required: true },
            ],
        };

        const curl = buildSafePostmanCurl(
            ep,
            'https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=1020304050'
        );

        expect(curl).toContain('curl -X GET');
        expect(curl).toContain('documentType=CC&documentNumber=1020304050');
        expect(curl).toContain('Bearer YOUR_VERIFIK_TOKEN');
        expect(curl).not.toContain('REAL_SECRET_JWT');
        expect(curl).not.toContain('sk_live_123456');
        expect(curl).toContain('X-Api-Key: YOUR_SECRET_VALUE');
    });

    it('includes JSON payload for POST requests', () => {
        const ep: ApiEndpoint = {
            id: 'liveness',
            label: 'Liveness',
            method: 'POST',
            url: 'https://api.verifik.co/v2/face-recognition/liveness',
            headers: [{ key: 'Content-Type', value: 'application/json' }],
            body: { os: 'DESKTOP' },
        };

        const curl = buildSafePostmanCurl(ep, ep.url, '{"os":"DESKTOP"}');
        expect(curl).toContain('curl -X POST');
        expect(curl).toContain(`-d '{"os":"DESKTOP"}'`);
    });
});
