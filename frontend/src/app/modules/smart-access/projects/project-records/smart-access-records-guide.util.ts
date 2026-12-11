import type {
    AccessProject,
    AccessProjectFlow,
    AppLoginRow,
    AuthDeviceRow,
    AuthRiskEventRow,
    AuthRiskTriggeredPolicy,
    AuthSessionRow,
    SmartAccessLoginSettings,
    SmartAccessOidcClientConfig,
    SmartAccessWebhookSigningConfig,
} from '../smart-access-projects.types';
import { isIncompleteSmartAccessWizard } from '../setup/smart-access-setup-draft.util';

export type SmartAccessDeveloperTab = 'hosted' | 'api' | 'oidc' | 'webhooks' | 'mcp';

export type SmartAccessRecordsViewState = 'loading' | 'error' | 'true_empty' | 'filtered_empty' | 'populated';

export interface SmartAccessRecordsViewInput {
    loading: boolean;
    errorKey: string | null;
    total: number;
    activeFilterCount: number;
    rowCount: number;
}

export interface SmartAccessWebhookSummary {
    configured: boolean;
    active: boolean;
    url: string;
    hasSecret: boolean;
}

export const SMART_ACCESS_DEVELOPER_TABS: readonly SmartAccessDeveloperTab[] = [
    'hosted',
    'api',
    'oidc',
    'webhooks',
    'mcp',
];

export const SMART_ACCESS_MCP_TOOL_HIGHLIGHTS: readonly string[] = [
    'smart_access_list_records',
    'smart_access_list_users',
    'smart_access_list_sessions',
    'smart_access_send_test_webhook',
    'smart_access_create_step_up',
];

export const resolveRecordsViewState = (input: SmartAccessRecordsViewInput): SmartAccessRecordsViewState => {
    if (input.loading) return 'loading';
    if (input.errorKey) return 'error';
    if (input.rowCount > 0) return 'populated';
    if (input.activeFilterCount > 0 || input.total > 0) return 'filtered_empty';
    return 'true_empty';
};

export const resolveSmartAccessHostedUrl = (kycBaseUrl: string | undefined, projectId: string): string => {
    const cleanBase = String(kycBaseUrl || 'https://access.verifik.co').replace(/\/+$/, '');
    const cleanId = String(projectId || '').trim();
    return cleanId ? `${cleanBase}/sign-in/${cleanId}` : cleanBase;
};

export const resolveSmartAccessMcpUrl = (smartAgentUrl?: string): string => {
    const clean = String(smartAgentUrl || 'https://ai.verifik.co').replace(/\/+$/, '');
    return clean ? `${clean}/mcp` : 'https://ai.verifik.co/mcp';
};

export const resolveActiveAuthMethodKeys = (login?: SmartAccessLoginSettings | null): string[] => {
    if (!login) return [];
    const keys: string[] = [];
    if (login.email || (login.emailGateway && login.emailGateway !== 'none')) {
        keys.push('smartAccessProjects.developerKit.methodEmailOtp');
    }
    if (login.phone || (login.phoneGateway && login.phoneGateway !== 'none')) {
        keys.push('smartAccessProjects.developerKit.methodPhoneOtp');
    }
    if (login.allowPasskeys) {
        keys.push('smartAccessProjects.detail.passkeys');
    }
    if (login.magicLink) {
        keys.push('smartAccessProjects.detail.magicLink.badge');
    }
    if (login.faceLiveness) {
        keys.push('smartAccessProjects.detail.biometrics');
    }
    if (login.mfaPolicy === 'optional' || login.mfaPolicy === 'required') {
        keys.push(`smartAccessProjects.detail.mfa.badge_${login.mfaPolicy}`);
    }
    return keys;
};

export const resolveSmartAccessWebhookState = (
    signing: SmartAccessWebhookSigningConfig | null,
    flow?: AccessProjectFlow | null
): SmartAccessWebhookSummary => {
    const url = (signing?.webhookUrl || flow?.integrations?.webhook || '').trim();
    const configured = Boolean(url);
    return {
        configured,
        active: Boolean(signing?.webhookActive),
        url,
        hasSecret: Boolean(signing?.hasSigningSecret),
    };
};

export const resolveProjectDraftState = (project: AccessProject | null, flow: AccessProjectFlow | null): boolean =>
    isIncompleteSmartAccessWizard(project) || flow?.status === 'draft';

export const buildSmartAccessEmailOtpCurl = ({
    apiUrl,
    projectId,
    projectFlowId,
}: {
    apiUrl?: string;
    projectId: string;
    projectFlowId?: string | null;
}): string => {
    const base = String(apiUrl || 'https://api.verifik.co').replace(/\/+$/, '');
    const flowId = projectFlowId || 'YOUR_PROJECT_FLOW_ID';
    return `curl -X POST ${base}/v2/email-validations \\
  -H "Content-Type: application/json" \\
  -d '{
    "project": "${projectId}",
    "projectFlow": "${flowId}",
    "email": "user@example.com",
    "type": "login",
    "validationMethod": "verificationCode"
  }'`;
};

export const buildSmartAccessMagicLinkCurl = ({
    apiUrl,
    projectId,
    projectFlowId,
}: {
    apiUrl?: string;
    projectId: string;
    projectFlowId?: string | null;
}): string => {
    const base = String(apiUrl || 'https://api.verifik.co').replace(/\/+$/, '');
    const flowId = projectFlowId || 'YOUR_PROJECT_FLOW_ID';
    return `curl -X POST ${base}/v3/auth/magic-link/send \\
  -H "Content-Type: application/json" \\
  -d '{
    "project": "${projectId}",
    "projectFlow": "${flowId}",
    "email": "user@example.com",
    "language": "en"
  }'`;
};

export const buildSmartAccessOidcEndpoints = ({
    apiUrl,
    oidcConfig,
}: {
    apiUrl?: string;
    oidcConfig?: SmartAccessOidcClientConfig | null;
}): { discoveryUrl: string; jwksUri: string; authorizeUrl: string } => {
    const base = String(apiUrl || 'https://api.verifik.co').replace(/\/+$/, '');
    return {
        discoveryUrl: oidcConfig?.discoveryUrl || `${base}/v3/oidc/.well-known/openid-configuration`,
        jwksUri: oidcConfig?.jwksUri || `${base}/v3/oidc/.well-known/jwks.json`,
        authorizeUrl: oidcConfig?.authorizeUrl || `${base}/v3/oidc/authorize`,
    };
};

export const buildSmartAccessMcpConfigJson = ({ mcpUrl }: { mcpUrl: string }): string =>
    JSON.stringify(
        {
            mcpServers: {
                'verifik-smartaccess': {
                    url: mcpUrl,
                    headers: {
                        Authorization: 'Bearer YOUR_VERIFIK_JWT',
                    },
                },
            },
        },
        null,
        2
    );

export const smartAccessRecordStatusClass = (status?: string | null): string => {
    const normalized = String(status || '').toUpperCase();
    if (normalized === 'COMPLETED') {
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300';
    }
    if (normalized === 'ONGOING' || normalized === 'STARTED') {
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300';
    }
    if (normalized === 'FAILED') {
        return 'bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-300';
    }
    if (normalized === 'EXPIRED') {
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300';
    }
    return 'bg-stone-100 text-stone-700 dark:bg-gray-800 dark:text-stone-300';
};

export interface EnrichedLoginRecord {
    row: AppLoginRow;
    session: AuthSessionRow | null;
    riskEvent: AuthRiskEventRow | null;
    device: AuthDeviceRow | null;
    ipAddress: string;
    geoLabel: string;
    coordinatesLabel: string;
    deviceSummary: string;
    userAgent: string;
    fingerprintHash: string;
    authMethod: string;
    amr: string[];
    acr: string;
    botScore: number | null;
    riskDecision: string;
    riskBadgeClass: string;
    attackModeActive: boolean;
    triggeredPolicies: AuthRiskTriggeredPolicy[];
    failureReason: string;
    livenessScore: number | null;
}

const _extractId = (val: unknown): string => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'object' && '_id' in val && typeof (val as { _id?: unknown })._id === 'string') {
        return (val as { _id: string })._id;
    }
    return '';
};

const _formatRiskBadgeClass = (decision: string, botScore: number | null): string => {
    if (decision === 'block' || (botScore !== null && botScore >= 0.7)) {
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';
    }
    if (decision === 'challenge' || decision === 'verify' || (botScore !== null && botScore >= 0.4)) {
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
    }
    if (decision === 'log') {
        return 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300';
    }
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
};

export const buildEnrichedLoginRecord = (
    row: AppLoginRow,
    sessions: AuthSessionRow[] = [],
    riskEvents: AuthRiskEventRow[] = [],
    devices: AuthDeviceRow[] = []
): EnrichedLoginRecord => {
    const authSessionId = _extractId(row.authSession);
    const authUserId = _extractId(row.authUser);
    const rowTs = row.createdAt ? new Date(row.createdAt).getTime() : NaN;

    let session: AuthSessionRow | null =
        (typeof row.authSession === 'object' && row.authSession ? row.authSession : null) ||
        sessions.find((s) => (authSessionId && s._id === authSessionId) || s.appLogin === row._id) ||
        null;

    if (!session && authUserId && Number.isFinite(rowTs)) {
        session =
            sessions.find((s) => {
                if (_extractId(s.authUser) !== authUserId || !s.createdAt) return false;
                return Math.abs(new Date(s.createdAt).getTime() - rowTs) <= 120_000;
            }) || null;
    }

    const rawIp =
        row.ipAddress ||
        session?.ipAddress ||
        row.emailValidation?.ipAddress ||
        row.phoneValidation?.ipAddress ||
        '';

    let riskEvent: AuthRiskEventRow | null = null;
    if (riskEvents.length > 0) {
        let bestScore = Infinity;
        for (const ev of riskEvents) {
            const evTs = ev.createdAt ? new Date(ev.createdAt).getTime() : NaN;
            const timeDiff = Number.isFinite(rowTs) && Number.isFinite(evTs) ? Math.abs(evTs - rowTs) : Infinity;
            const userMatch = Boolean(authUserId && _extractId(ev.authUser) === authUserId);
            const ipMatch = Boolean(rawIp && ev.ipAddress && ev.ipAddress === rawIp);
            if ((userMatch || ipMatch) && timeDiff <= 300_000 && timeDiff < bestScore) {
                bestScore = timeDiff;
                riskEvent = ev;
            }
        }
    }

    const device: AuthDeviceRow | null =
        devices.find(
            (d) =>
                (riskEvent?.fingerprintHash && d.fingerprintHash === riskEvent.fingerprintHash) ||
                (authUserId &&
                    _extractId(d.authUser) === authUserId &&
                    (!rawIp || !d.lastIp || d.lastIp === rawIp))
        ) || null;

    const ipAddress = rawIp || riskEvent?.ipAddress || device?.lastIp || '';

    const acl = row.accessControlLog;
    const geoParts = [
        acl?.city || riskEvent?.geo?.city || device?.lastGeo?.city,
        acl?.state,
        acl?.country || acl?.country_code || riskEvent?.geo?.country || device?.lastGeo?.country,
    ]
        .map((v) => String(v || '').trim())
        .filter(Boolean);
    const geoLabel = [...new Set(geoParts)].join(', ');

    const lat = acl?.lat ?? (riskEvent?.geo?.lat != null ? String(riskEvent.geo.lat) : device?.lastGeo?.lat != null ? String(device.lastGeo.lat) : '');
    const lng = acl?.lng ?? (riskEvent?.geo?.lng != null ? String(riskEvent.geo.lng) : device?.lastGeo?.lng != null ? String(device.lastGeo.lng) : '');
    const coordinatesLabel = lat && lng ? `${lat}, ${lng}` : '';

    const devInfo = session?.deviceInfo || device?.deviceInfo;
    const infoParts = [devInfo?.browser, devInfo?.os, devInfo?.device]
        .map((p) => String(p || '').trim())
        .filter((p) => p && p.toLowerCase() !== 'unknown');
    const aclDeviceParts = [acl?.device?.brand, acl?.device?.model, acl?.device?.type]
        .map((p) => String(p || '').trim())
        .filter(Boolean);
    const deviceSummary =
        device?.deviceLabel ||
        (infoParts.length > 0 ? infoParts.join(' · ') : '') ||
        (aclDeviceParts.length > 0 ? aclDeviceParts.join(' ') : '');

    const userAgent = row.userAgent || session?.userAgent || device?.userAgent || '';
    const fingerprintHash = riskEvent?.fingerprintHash || device?.fingerprintHash || acl?.device?.id || '';

    const authMethod = row.accessMode || row.type || riskEvent?.method || '';
    const amr = Array.isArray(session?.amr) ? session.amr : [];
    const acr = session?.acr || '';

    const botScore = typeof riskEvent?.botScore === 'number' ? riskEvent.botScore : null;
    const riskDecision = riskEvent?.decision || (botScore !== null ? 'allow' : '');
    const riskBadgeClass = _formatRiskBadgeClass(riskDecision, botScore);
    const attackModeActive = Boolean(riskEvent?.attackModeActive);
    const triggeredPolicies = Array.isArray(riskEvent?.triggeredPolicies) ? riskEvent.triggeredPolicies : [];

    const policyReasons = triggeredPolicies
        .map((p) => p.reason || p.policy)
        .filter(Boolean)
        .join(', ');
    const failedAttempts = row.emailValidation?.failedAttempts || row.phoneValidation?.failedAttempts || 0;
    const statusNorm = String(row.status || '').toUpperCase();
    const failureReason =
        row.failedReason ||
        row.biometricValidation?.failedReason ||
        session?.revokedReason ||
        policyReasons ||
        (statusNorm === 'FAILED' && failedAttempts > 0 ? `${failedAttempts} failed verification attempt(s)` : '') ||
        (statusNorm === 'EXPIRED' ? 'Validation or session expired' : '') ||
        (statusNorm === 'FAILED' ? 'Verification failed' : '');

    const livenessScore =
        typeof row.biometricValidation?.livenessScore === 'number'
            ? row.biometricValidation.livenessScore
            : null;

    return {
        row,
        session,
        riskEvent,
        device,
        ipAddress,
        geoLabel,
        coordinatesLabel,
        deviceSummary,
        userAgent,
        fingerprintHash,
        authMethod,
        amr,
        acr,
        botScore,
        riskDecision,
        riskBadgeClass,
        attackModeActive,
        triggeredPolicies,
        failureReason,
        livenessScore,
    };
};
