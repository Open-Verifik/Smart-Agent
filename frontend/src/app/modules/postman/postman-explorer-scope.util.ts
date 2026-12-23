import type { ApiEndpoint } from './postman.types';

export type PostmanExplorerMode = 'smartcheck' | 'smartenroll' | 'human-id';

export interface ExplorerSectionMeta {
    id: string;
    label: string;
    order: number;
    defaultCollapsed?: boolean;
}

export const SMARTENROLL_SECTIONS: Readonly<Record<string, ExplorerSectionMeta>> = {
    HUMAN_ID: {
        id: 'HUMAN_ID',
        label: 'HumanID (Zero-Knowledge)',
        order: 1,
    },
    DOCUMENT_LIVENESS: {
        id: 'DOCUMENT_LIVENESS',
        label: 'Document Liveness',
        order: 2,
    },
    DOCUMENT_OCR: {
        id: 'DOCUMENT_OCR',
        label: 'Document OCR (SmartScan)',
        order: 3,
    },
    FACE_BIOMETRICS: {
        id: 'FACE_BIOMETRICS',
        label: 'Face Biometrics (Stateless)',
        order: 4,
    },
    OTP_MESSAGING: {
        id: 'OTP_MESSAGING',
        label: 'OTP & Messaging',
        order: 5,
    },
    SMART_ENROLL_CHECKS: {
        id: 'SMART_ENROLL_CHECKS',
        label: 'SmartEnroll Checks',
        order: 6,
    },
    LEGACY_FACE_STORAGE: {
        id: 'LEGACY_FACE_STORAGE',
        label: 'Legacy Face Storage (Opt-In)',
        order: 7,
        defaultCollapsed: true,
    },
};

export interface QuickStartCard {
    title: string;
    subtitle: string;
    badge?: string;
    codeCandidates: string[];
    urlPattern: RegExp;
}

export const EXPLORER_QUICK_STARTS: Readonly<Record<Exclude<PostmanExplorerMode, 'smartcheck'>, QuickStartCard[]>> = {
    smartenroll: [
        {
            title: 'Encrypt HumanID',
            subtitle: 'Zero-knowledge biometric proof with optional liveness',
            badge: 'Zero Storage',
            codeCandidates: [
                'human-ids',
                'human-id-active-user',
                'human-id-liveness-active-user',
                'zelf-proofs',
                'zelf-proof-liveness-active-user',
            ],
            urlPattern: /\/(human-id|zelf-proof)\/encrypt/i,
        },
        {
            title: 'Scan Agent OCR',
            subtitle: 'AI document extraction across passports & national IDs',
            badge: 'Recommended',
            codeCandidates: ['ocr_scan_gpt', 'ocr_scan_agent'],
            urlPattern: /\/ocr\/scan-gpt/i,
        },
        {
            title: 'Document Liveness',
            subtitle: 'AI forensic anti-spoofing (screen, print, tamper)',
            badge: 'AI Forensic',
            codeCandidates: ['document-liveness'],
            urlPattern: /document-liveness/i,
        },
        {
            title: 'Face Compare 1:1',
            subtitle: 'Stateless selfie vs. ID portrait comparison',
            codeCandidates: ['face_recognition_compare', 'face_recognition_compare_live'],
            urlPattern: /face-recognition\/compare/i,
        },
    ],
    'human-id': [
        {
            title: 'Encrypt HumanID',
            subtitle: 'Create a zero-knowledge encrypted biometric proof',
            badge: 'Zero Storage',
            codeCandidates: ['human-ids', 'zelf-proofs'],
            urlPattern: /\/(human-id|zelf-proof)\/encrypt$/i,
        },
        {
            title: 'Encrypt HumanID QR',
            subtitle: 'Generate a scannable HumanID QR proof',
            codeCandidates: ['human-id-encrypt-qr', 'zelf-proof-encrypt-qr'],
            urlPattern: /\/(human-id|zelf-proof)\/encrypt-qr/i,
        },
        {
            title: 'Decrypt HumanID',
            subtitle: 'Verify a live face and unlock private metadata',
            codeCandidates: ['human-id-decrypt', 'zelf-proof-decrypt'],
            urlPattern: /\/(human-id|zelf-proof)\/decrypt/i,
        },
        {
            title: 'Preview HumanID',
            subtitle: 'Inspect public metadata without face decryption',
            codeCandidates: ['human-id-preview', 'zelf-proof-preview'],
            urlPattern: /\/(human-id|zelf-proof)\/preview/i,
        },
    ],
};

const isHumanIdEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url' | 'category'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    const cat = (ep.category || '').toLowerCase();
    return (
        code === 'human-ids' ||
        code.startsWith('human-id-') ||
        code === 'zelf-proofs' ||
        code.startsWith('zelf-proof-') ||
        url.includes('/human-id/') ||
        url.includes('/zelf-proof/') ||
        cat === 'zelf'
    );
};

const isDocumentLivenessEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    return code === 'document-liveness' || code === 'document_liveness' || url.includes('document-liveness');
};

const isOcrEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url' | 'category'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    const cat = (ep.category || '').toLowerCase();
    return code.startsWith('ocr_') || url.includes('/ocr/') || cat === 'ocr';
};

const isLegacyFaceStorageEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    return (
        code.startsWith('face_recognition_search') ||
        code.startsWith('face_recognition_persons') ||
        code.startsWith('face_recognition_collections') ||
        code === 'face_recognition_verify' ||
        code === 'biometric_face_storage_gb' ||
        url.includes('/face-recognition/search') ||
        url.includes('/face-recognition/persons') ||
        url.includes('/face-recognition/collections') ||
        url.includes('/face-recognition/verify')
    );
};

const isStatelessFaceBiometricsEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url'>): boolean => {
    if (isLegacyFaceStorageEndpoint(ep)) return false;
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    return (
        code.startsWith('face_recognition_') ||
        url.includes('/face-recognition/liveness') ||
        url.includes('/face-recognition/compare') ||
        url.includes('/face-recognition/detect') ||
        url.includes('/face-recognition/face-validation')
    );
};

const isGlobalOtpEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url' | 'country'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    const country = (ep.country || '').trim().toLowerCase();
    if (country && country !== 'world' && country !== 'global') return false;
    return (
        code === 'communication_global_email_otp' ||
        code === 'communication_messaging_sms' ||
        code === 'communication_global_messaging_whatsapp' ||
        /^\/?v2\/communication\/(email|sms|whatsapp)$/.test(url)
    );
};

const isSmartEnrollCheckEndpoint = (ep: Pick<ApiEndpoint, 'code' | 'url'>): boolean => {
    const code = (ep.code || '').toLowerCase();
    const url = (ep.url || '').toLowerCase();
    return code.startsWith('smart_enroll_') || url.includes('/smart/enroll/');
};

export function resolveExplorerSection(
    ep: Pick<ApiEndpoint, 'code' | 'url' | 'category' | 'country'>,
    mode: PostmanExplorerMode
): ExplorerSectionMeta | null {
    if (mode === 'smartcheck') return null;

    if (mode === 'human-id') {
        if (isHumanIdEndpoint(ep)) return SMARTENROLL_SECTIONS['HUMAN_ID'];
        const code = (ep.code || '').toLowerCase();
        if (code === 'face_recognition_liveness') return SMARTENROLL_SECTIONS['FACE_BIOMETRICS'];
        return null;
    }

    // mode === 'smartenroll'
    if (isHumanIdEndpoint(ep)) return SMARTENROLL_SECTIONS['HUMAN_ID'];
    if (isDocumentLivenessEndpoint(ep)) return SMARTENROLL_SECTIONS['DOCUMENT_LIVENESS'];
    if (isOcrEndpoint(ep)) return SMARTENROLL_SECTIONS['DOCUMENT_OCR'];
    if (isStatelessFaceBiometricsEndpoint(ep)) return SMARTENROLL_SECTIONS['FACE_BIOMETRICS'];
    if (isGlobalOtpEndpoint(ep)) return SMARTENROLL_SECTIONS['OTP_MESSAGING'];
    if (isSmartEnrollCheckEndpoint(ep)) return SMARTENROLL_SECTIONS['SMART_ENROLL_CHECKS'];
    if (isLegacyFaceStorageEndpoint(ep)) return SMARTENROLL_SECTIONS['LEGACY_FACE_STORAGE'];

    return null;
}

export function endpointMatchesExplorerMode(
    ep: Pick<ApiEndpoint, 'code' | 'url' | 'category' | 'country'>,
    mode: PostmanExplorerMode
): boolean {
    if (mode === 'smartcheck') return true;
    return resolveExplorerSection(ep, mode) !== null;
}

/**
 * Curated endpoint ordering within product sections:
 *  - Puts Scan Agent (`ocr_scan_gpt` / `ocr_scan_agent`) first inside OCR
 *  - Puts Encrypt HumanID first inside HumanID
 */
export function explorerEndpointRank(ep: Pick<ApiEndpoint, 'code'>): number {
    const code = (ep.code || '').toLowerCase();
    if (code === 'human-ids' || code === 'zelf-proofs') return 1;
    if (code === 'human-id-liveness-one-time') return 2;
    if (
        code === 'human-id-active-user' ||
        code === 'human-id-liveness-active-user' ||
        code === 'zelf-proof-liveness-active-user'
    ) {
        return 3;
    }
    if (code === 'human-id-encrypt-qr' || code === 'zelf-proof-encrypt-qr') return 4;
    if (code === 'human-id-decrypt' || code === 'zelf-proof-decrypt') return 5;
    if (code === 'human-id-preview' || code === 'zelf-proof-preview') return 6;
    if (code === 'ocr_scan_gpt' || code === 'ocr_scan_agent') return 1;
    if (code === 'ocr_scan_studio') return 2;
    if (code === 'ocr_scan_pro') return 3;
    if (code === 'face_recognition_liveness') return 1;
    if (code === 'face_recognition_compare') return 2;
    if (code === 'face_recognition_compare_live') return 3;
    return 50;
}

export function explorerSectionSortOrder(sectionLabel: string): number {
    const match = Object.values(SMARTENROLL_SECTIONS).find((s) => s.label === sectionLabel);
    return match ? match.order : 99;
}

export function findQuickStartEndpoint(
    endpoints: ApiEndpoint[],
    card: QuickStartCard
): ApiEndpoint | null {
    for (const code of card.codeCandidates) {
        const hit = endpoints.find((ep) => (ep.code || '').toLowerCase() === code.toLowerCase());
        if (hit) return hit;
    }
    return endpoints.find((ep) => card.urlPattern.test(ep.url || '')) ?? null;
}
