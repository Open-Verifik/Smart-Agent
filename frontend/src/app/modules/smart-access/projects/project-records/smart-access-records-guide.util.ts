import type {
    AccessProject,
    AccessProjectFlow,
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
    const cleanBase = String(kycBaseUrl || 'https://access.app').replace(/\/+$/, '');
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
