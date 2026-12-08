import { describe, expect, it } from 'vitest';
import {
    buildPostmanPrefillFromChat,
    extractResultSummaryCard,
    humanizeFieldKey,
} from './chat-result-summary.util';

describe('chat-result-summary.util', () => {
    it('humanizes camelCase and snake_case field keys', () => {
        expect(humanizeFieldKey('fullName')).toBe('Full Name');
        expect(humanizeFieldKey('documentNumber')).toBe('Document Number');
        expect(humanizeFieldKey('custom_registry_code')).toBe('Custom Registry Code');
    });

    it('extracts structured summary fields and classifies verified status', () => {
        const card = extractResultSummaryCard(
            {
                data: {
                    fullName: 'ANA MARIA LOPEZ',
                    documentType: 'CC',
                    documentNumber: '1012345678',
                    status: 'VIGENTE',
                    photo: 'data:image/png;base64,AAA',
                },
            },
            { tool: 'colombia_api_identity_lookup', args: { documentType: 'CC', documentNumber: '1012345678' } },
        );

        expect(card.statusTone).toBe('verified');
        expect(card.statusLabelKey).toBe('chat.result.statusVerified');
        expect(card.primaryTitle).toBe('ANA MARIA LOPEZ');
        expect(card.fields.some((f) => f.key === 'documentNumber' && f.monospace)).toBe(true);
        expect(card.fields.some((f) => f.key === 'photo')).toBe(false);
    });

    it('flags warning tone when watchlist matches or suspension statuses appear', () => {
        const card = extractResultSummaryCard(
            {
                fullName: 'JOHN DOE',
                matches: [{ list: 'OFAC', score: 98 }],
            },
            { tool: 'world_api_ofac', args: { fullName: 'JOHN DOE' } },
        );

        expect(card.statusTone).toBe('warning');
        expect(card.statusLabelKey).toBe('chat.result.statusWarning');
        expect(card.fields.find((f) => f.key === 'matches')?.value).toBe('1');
    });

    it('builds Postman prefill payload stripping placeholder/giant image blobs', () => {
        const prefill = buildPostmanPrefillFromChat(
            {
                tool: 'ocr_scan_studio',
                args: {
                    country: 'Colombia',
                    documentType: 'CC',
                    image: '[Image attachment]',
                },
            },
            'credits',
        );

        expect(prefill).toEqual({
            v: 1,
            source: 'history',
            code: 'ocr_scan_studio',
            paramValues: { country: 'Colombia', documentType: 'CC' },
            paymentMode: 'credits',
        });
    });
});
