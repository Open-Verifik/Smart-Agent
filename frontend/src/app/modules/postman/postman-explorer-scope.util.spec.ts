import { describe, expect, it } from 'vitest';
import {
    EXPLORER_QUICK_STARTS,
    SMARTENROLL_SECTIONS,
    endpointMatchesExplorerMode,
    explorerEndpointRank,
    explorerSectionSortOrder,
    findQuickStartEndpoint,
    resolveExplorerSection,
} from './postman-explorer-scope.util';
import type { ApiEndpoint } from './postman.types';

const ep = (partial: Partial<ApiEndpoint>): ApiEndpoint =>
    ({
        id: partial.code || 'ep',
        label: partial.label || 'Endpoint',
        method: 'POST',
        url: partial.url || '',
        code: partial.code || '',
        category: partial.category || 'OTHER',
        country: partial.country || 'world',
        ...partial,
    }) as ApiEndpoint;

describe('postman-explorer-scope.util', () => {
    it('routes all core SmartEnroll endpoints (HumanID, Doc Liveness, OCR, Stateless Face, OTP, Checks) into clean sections', () => {
        expect(resolveExplorerSection(ep({ code: 'human-ids', url: '/v2/human-id/encrypt' }), 'smartenroll')).toBe(
            SMARTENROLL_SECTIONS['HUMAN_ID']
        );
        expect(resolveExplorerSection(ep({ code: 'zelf-proofs', url: '/v2/zelf-proof/encrypt' }), 'smartenroll')).toBe(
            SMARTENROLL_SECTIONS['HUMAN_ID']
        );
        expect(
            resolveExplorerSection(ep({ code: 'document-liveness', url: '/document-liveness' }), 'smartenroll')
        ).toBe(SMARTENROLL_SECTIONS['DOCUMENT_LIVENESS']);
        expect(resolveExplorerSection(ep({ code: 'ocr_scan_gpt', url: 'v2/ocr/scan-gpt' }), 'smartenroll')).toBe(
            SMARTENROLL_SECTIONS['DOCUMENT_OCR']
        );
        expect(
            resolveExplorerSection(ep({ code: 'face_recognition_compare', url: 'v2/face-recognition/compare' }), 'smartenroll')
        ).toBe(SMARTENROLL_SECTIONS['FACE_BIOMETRICS']);
        expect(
            resolveExplorerSection(ep({ code: 'communication_global_email_otp', url: 'v2/communication/email' }), 'smartenroll')
        ).toBe(SMARTENROLL_SECTIONS['OTP_MESSAGING']);
        expect(
            resolveExplorerSection(ep({ code: 'smart_enroll_identity_check', url: 'v2/smart/enroll/identity/check' }), 'smartenroll')
        ).toBe(SMARTENROLL_SECTIONS['SMART_ENROLL_CHECKS']);
    });

    it('separates legacy 1:N Face Search & Persons into the collapsed Legacy Face Storage (Opt-In) section', () => {
        const searchSec = resolveExplorerSection(
            ep({ code: 'face_recognition_search_live_face', url: 'v2/face-recognition/search-live-face' }),
            'smartenroll'
        );
        const personSec = resolveExplorerSection(
            ep({ code: 'face_recognition_persons', url: 'v2/face-recognition/persons' }),
            'smartenroll'
        );
        expect(searchSec).toBe(SMARTENROLL_SECTIONS['LEGACY_FACE_STORAGE']);
        expect(personSec).toBe(SMARTENROLL_SECTIONS['LEGACY_FACE_STORAGE']);
        expect(searchSec?.defaultCollapsed).toBe(true);
    });

    it('excludes country-specific SmartCheck registries from smartenroll and human-id modes', () => {
        const coCedula = ep({
            code: 'colombia_api_cedula',
            url: '/v2/co/cedula',
            country: 'Colombia',
            category: 'IDENTITY',
        });
        expect(endpointMatchesExplorerMode(coCedula, 'smartenroll')).toBe(false);
        expect(endpointMatchesExplorerMode(coCedula, 'human-id')).toBe(false);
        expect(endpointMatchesExplorerMode(coCedula, 'smartcheck')).toBe(true);
    });

    it('scopes human-id mode strictly to HumanID proofs & liveness', () => {
        expect(endpointMatchesExplorerMode(ep({ code: 'human-id-decrypt', url: '/v2/human-id/decrypt' }), 'human-id')).toBe(true);
        expect(endpointMatchesExplorerMode(ep({ code: 'face_recognition_liveness' }), 'human-id')).toBe(true);
        expect(endpointMatchesExplorerMode(ep({ code: 'ocr_scan_gpt' }), 'human-id')).toBe(false);
        expect(endpointMatchesExplorerMode(ep({ code: 'document-liveness' }), 'human-id')).toBe(false);
    });

    it('ranks Scan Agent first in OCR and orders HumanID before Legacy Face Storage', () => {
        expect(explorerEndpointRank(ep({ code: 'ocr_scan_gpt' }))).toBeLessThan(
            explorerEndpointRank(ep({ code: 'ocr_scan_studio' }))
        );
        expect(explorerSectionSortOrder(SMARTENROLL_SECTIONS['HUMAN_ID'].label)).toBeLessThan(
            explorerSectionSortOrder(SMARTENROLL_SECTIONS['LEGACY_FACE_STORAGE'].label)
        );
    });

    it('resolves Quick-Start starter cards for both canonical human-id* and legacy zelf-proof* codes', () => {
        const catalog = [
            ep({ code: 'zelf-proofs', url: '/v2/zelf-proof/encrypt' }),
            ep({ code: 'ocr_scan_gpt', url: 'v2/ocr/scan-gpt' }),
            ep({ code: 'document-liveness', url: '/document-liveness' }),
        ];
        expect(findQuickStartEndpoint(catalog, EXPLORER_QUICK_STARTS.smartenroll[0])?.code).toBe('zelf-proofs');
        expect(findQuickStartEndpoint(catalog, EXPLORER_QUICK_STARTS.smartenroll[1])?.code).toBe('ocr_scan_gpt');
        expect(findQuickStartEndpoint(catalog, EXPLORER_QUICK_STARTS.smartenroll[2])?.code).toBe('document-liveness');
    });
});
