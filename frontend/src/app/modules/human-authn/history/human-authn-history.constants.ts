/** Canonical AppFeature codes billed by HumanAuthn / HumanID demos (liveness + HumanID). */
export const HUMAN_AUTHN_FEATURE_CODES = [
    'face_recognition_liveness',
    'human-ids',
    'human-id-liveness-one-time',
    'human-id-active-user',
    'human-id-encrypt-qr',
    'human-id-decrypt',
    'human-id-preview',
] as const;

export type HumanAuthnFeatureCode = (typeof HUMAN_AUTHN_FEATURE_CODES)[number];

/** Canonical -> all equivalent codes (including legacy `zelf-proof*` rows in historical API logs). */
export const HUMAN_AUTHN_CODE_EQUIVALENTS: Readonly<Record<string, readonly string[]>> = {
    face_recognition_liveness: ['face_recognition_liveness'],
    'human-ids': ['human-ids', 'zelf-proofs'],
    'human-id-liveness-one-time': ['human-id-liveness-one-time'],
    'human-id-active-user': [
        'human-id-active-user',
        'human-id-liveness-active-user',
        'zelf-proof-liveness-active-user',
    ],
    'human-id-encrypt-qr': ['human-id-encrypt-qr', 'zelf-proof-encrypt-qr'],
    'human-id-decrypt': ['human-id-decrypt', 'zelf-proof-decrypt'],
    'human-id-preview': ['human-id-preview', 'zelf-proof-preview'],
};

/** Full list of canonical + legacy codes for `in_code` queries so historical rows remain visible. */
export const HUMAN_AUTHN_QUERY_FEATURE_CODES: readonly string[] = Array.from(
    new Set(Object.values(HUMAN_AUTHN_CODE_EQUIVALENTS).flat())
);

export const expandHumanAuthnFilterCodes = (code: string): readonly string[] =>
    HUMAN_AUTHN_CODE_EQUIVALENTS[code] ?? [code];

export const isHumanAuthnFeatureCode = (code?: string | null): boolean =>
    !!code && HUMAN_AUTHN_QUERY_FEATURE_CODES.includes(code);
