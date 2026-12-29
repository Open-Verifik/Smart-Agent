import type {
    AccessProject,
    AccessProjectFlow,
    SmartAccessAuthProtectionConfig,
    SmartAccessLoginSettings,
    SmartAccessOidcClientConfig,
    SmartAccessWebhookSigningConfig,
} from '../smart-access-projects.types';
import { isIncompleteSmartAccessWizard } from '../setup/smart-access-setup-draft.util';

export type SmartAccessDetailTab = 'overview' | 'auth' | 'security' | 'integrations' | 'usage';

export const SMART_ACCESS_DETAIL_TABS: readonly SmartAccessDetailTab[] = [
    'overview',
    'auth',
    'security',
    'integrations',
    'usage',
];

export type SmartAccessChecklistActionType = 'tab' | 'fragment' | 'edit_redirect' | 'activate' | 'setup';

export interface SmartAccessChecklistItem {
    id: string;
    tier: 'essential' | 'recommended';
    completed: boolean;
    targetTab: SmartAccessDetailTab;
    fragment?: string;
    actionType: SmartAccessChecklistActionType;
    setupStep?: number;
    titleKey: string;
    hintKey: string;
    ctaKey: string;
}

export interface SmartAccessReadinessSummary {
    essentialDone: number;
    essentialTotal: number;
    essentialPct: number;
    recommendedDone: number;
    recommendedTotal: number;
    isLaunchReady: boolean;
    nextEssential: SmartAccessChecklistItem | null;
    essentialItems: SmartAccessChecklistItem[];
    recommendedItems: SmartAccessChecklistItem[];
}

export const isValidDetailTab = (value: unknown): value is SmartAccessDetailTab =>
    typeof value === 'string' && (SMART_ACCESS_DETAIL_TABS as readonly string[]).includes(value);

export const resolveDetailTabForFragment = (fragment?: string | null): SmartAccessDetailTab | null => {
    const clean = String(fragment || '').trim().toLowerCase();
    if (!clean) return null;
    if (clean === 'webhooks' || clean === 'oidc' || clean === 'mcp' || clean === 'post-login-redirect') {
        return 'integrations';
    }
    if (clean === 'protection' || clean === 'sessions' || clean === 'whitelist' || clean === 'step-up-playground' || clean === 'step-up') {
        return 'security';
    }
    if (clean === 'auth' || clean === 'methods' || clean === 'preview' || clean === 'branding') return 'auth';
    if (clean === 'usage' || clean === 'sandbox') return 'usage';
    if (clean === 'overview') return 'overview';
    return null;
};

const isValidHttpUrl = (value?: string | null): boolean => {
    const raw = String(value || '').trim();
    if (!raw) return false;
    try {
        const parsed = new URL(raw);
        return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && Boolean(parsed.hostname);
    } catch {
        return false;
    }
};

export const countActiveLoginMethods = (login?: SmartAccessLoginSettings | null): number => {
    if (!login) return 0;
    let count = 0;
    if (login.email) count += 1;
    if (login.phone) count += 1;
    if (login.magicLink) count += 1;
    if (login.allowPasskeys) count += 1;
    if (login.faceLiveness) count += 1;
    return count;
};

const hasAnyProtectionEnabled = (prot?: SmartAccessAuthProtectionConfig | null): boolean => {
    if (!prot?.policies) return false;
    return Object.values(prot.policies).some((pol) => pol?.action && pol.action !== 'off');
};

/** An address saved in the old place that sign-in ignores, or '' when there is nothing for the owner to confirm. */
export const unusedOldRedirectUrl = (flow: AccessProjectFlow | null | undefined): string =>
    `${flow?.integrations?.redirectUrl ?? ''}`.trim() ? '' : `${flow?.redirectUrl ?? ''}`.trim();

export const evaluateSmartAccessReadiness = ({
    project,
    flow,
    oidcConfig,
    webhookSigning,
    authProtection,
    incompleteWizard,
}: {
    project: AccessProject | null;
    flow: AccessProjectFlow | null;
    oidcConfig?: SmartAccessOidcClientConfig | null;
    webhookSigning?: SmartAccessWebhookSigningConfig | null;
    authProtection?: SmartAccessAuthProtectionConfig | null;
    incompleteWizard?: boolean;
}): SmartAccessReadinessSummary => {
    const login = flow?.loginSettings;
    const methodsConfigured = countActiveLoginMethods(login) > 0;
    const redirectConfigured = isValidHttpUrl(flow?.integrations?.redirectUrl);
    const wizardComplete =
        incompleteWizard === undefined ? !isIncompleteSmartAccessWizard(project) : !incompleteWizard;
    const accessRuleReviewed = wizardComplete || Boolean(flow?.security?.source);
    const isLive = Boolean(flow?.status && flow.status !== 'draft');

    const brandingObj = (project?.branding ?? {}) as Record<string, unknown>;
    const btnColor = String(brandingObj['buttonColor'] || '').toLowerCase();
    const hasCustomBranding = Boolean(
        brandingObj['logo'] ||
            brandingObj['image'] ||
            (btnColor && btnColor !== '#3f3f46' && btnColor !== '#2563eb')
    );
    const webhookReady = Boolean(webhookSigning?.webhookId && webhookSigning?.hasSigningSecret);
    const securityHardened = Boolean(
        (login?.mfaPolicy && login.mfaPolicy !== 'off') || hasAnyProtectionEnabled(authProtection)
    );
    const oidcEnabled = Boolean(oidcConfig?.enabled);

    const essentialItems: SmartAccessChecklistItem[] = [
        {
            id: 'methods',
            tier: 'essential',
            completed: methodsConfigured,
            targetTab: 'auth',
            actionType: methodsConfigured ? 'tab' : 'setup',
            setupStep: 1,
            titleKey: 'smartAccessProjects.detail.readiness.items.methods.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.methods.hint',
            ctaKey: methodsConfigured
                ? 'smartAccessProjects.detail.readiness.reviewCta'
                : 'smartAccessProjects.detail.readiness.items.methods.cta',
        },
        {
            id: 'redirect',
            tier: 'essential',
            completed: redirectConfigured,
            targetTab: 'integrations',
            actionType: 'edit_redirect',
            titleKey: 'smartAccessProjects.detail.readiness.items.redirect.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.redirect.hint',
            ctaKey: redirectConfigured
                ? 'smartAccessProjects.detail.readiness.reviewCta'
                : 'smartAccessProjects.detail.readiness.items.redirect.cta',
        },
        {
            id: 'access_rule',
            tier: 'essential',
            completed: accessRuleReviewed,
            targetTab: 'security',
            actionType: wizardComplete ? 'tab' : 'setup',
            setupStep: 2,
            titleKey: 'smartAccessProjects.detail.readiness.items.accessRule.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.accessRule.hint',
            ctaKey: accessRuleReviewed
                ? 'smartAccessProjects.detail.readiness.reviewCta'
                : 'smartAccessProjects.detail.readiness.items.accessRule.cta',
        },
        {
            id: 'activate',
            tier: 'essential',
            completed: isLive,
            targetTab: 'overview',
            actionType: 'activate',
            titleKey: 'smartAccessProjects.detail.readiness.items.activate.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.activate.hint',
            ctaKey: isLive
                ? 'smartAccessProjects.detail.readiness.liveCta'
                : 'smartAccessProjects.detail.readiness.items.activate.cta',
        },
    ];

    const recommendedItems: SmartAccessChecklistItem[] = [
        {
            id: 'branding',
            tier: 'recommended',
            completed: hasCustomBranding,
            targetTab: 'auth',
            actionType: 'setup',
            setupStep: 3,
            titleKey: 'smartAccessProjects.detail.readiness.items.branding.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.branding.hint',
            ctaKey: 'smartAccessProjects.detail.readiness.configureCta',
        },
        {
            id: 'webhook',
            tier: 'recommended',
            completed: webhookReady,
            targetTab: 'integrations',
            fragment: 'webhooks',
            actionType: 'fragment',
            titleKey: 'smartAccessProjects.detail.readiness.items.webhook.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.webhook.hint',
            ctaKey: 'smartAccessProjects.detail.readiness.configureCta',
        },
        {
            id: 'protection',
            tier: 'recommended',
            completed: securityHardened,
            targetTab: 'security',
            fragment: 'protection',
            actionType: 'fragment',
            titleKey: 'smartAccessProjects.detail.readiness.items.protection.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.protection.hint',
            ctaKey: 'smartAccessProjects.detail.readiness.configureCta',
        },
        {
            id: 'oidc',
            tier: 'recommended',
            completed: oidcEnabled,
            targetTab: 'integrations',
            fragment: 'oidc',
            actionType: 'fragment',
            titleKey: 'smartAccessProjects.detail.readiness.items.oidc.title',
            hintKey: 'smartAccessProjects.detail.readiness.items.oidc.hint',
            ctaKey: 'smartAccessProjects.detail.readiness.configureCta',
        },
    ];

    const essentialDone = essentialItems.filter((i) => i.completed).length;
    const essentialTotal = essentialItems.length;
    const essentialPct = Math.round((essentialDone / essentialTotal) * 100);
    const recommendedDone = recommendedItems.filter((i) => i.completed).length;
    const recommendedTotal = recommendedItems.length;

    return {
        essentialDone,
        essentialTotal,
        essentialPct,
        recommendedDone,
        recommendedTotal,
        isLaunchReady: essentialDone === essentialTotal,
        nextEssential: essentialItems.find((i) => !i.completed) ?? null,
        essentialItems,
        recommendedItems,
    };
};
