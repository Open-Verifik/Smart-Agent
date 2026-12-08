import type { SmartAccessWebhookOption, SmartAccessWebhookSigningConfig } from '../smart-access-projects.types';

export const normalizeWebhookUrl = (raw?: string | null): string => String(raw || '').trim();

export const isValidWebhookUrl = (raw?: string | null): boolean => {
    const clean = normalizeWebhookUrl(raw);
    if (!clean) return false;
    try {
        const parsed = new URL(clean);
        return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && Boolean(parsed.hostname);
    } catch {
        return false;
    }
};

export const defaultWebhookLabel = (projectName?: string | null): string => {
    const name = String(projectName || '').trim();
    if (!name) return 'SmartAccess Auth Webhook';
    const suffix = ' · Auth Webhook';
    const maxBase = Math.max(8, 40 - suffix.length);
    return `${name.slice(0, maxBase)}${suffix}`;
};

export const countLinkedFlows = (webhook?: SmartAccessWebhookOption | null): number => {
    const raw = webhook?.projectFlow;
    if (!Array.isArray(raw) || raw.length === 0) return 0;
    const ids = new Set<string>();
    for (const item of raw) {
        if (typeof item === 'string' && item.trim()) {
            ids.add(item.trim());
        } else if (item && typeof item === 'object') {
            const id = String(item._id || '').trim();
            if (id) ids.add(id);
        }
    }
    return ids.size;
};

export const linkedProjectNames = (webhook?: SmartAccessWebhookOption | null): string[] => {
    const raw = webhook?.projectFlow;
    if (!Array.isArray(raw) || raw.length === 0) return [];
    const names = new Set<string>();
    for (const item of raw) {
        if (!item || typeof item !== 'object') continue;
        const proj = item.project;
        if (proj && typeof proj === 'object' && proj.name) {
            names.add(String(proj.name).trim());
        }
    }
    return [...names];
};

export const buildSigningConfigAfterConnect = ({
    current,
    projectFlowId,
    projectId,
    webhook,
    signingSecretPreview,
}: {
    current: SmartAccessWebhookSigningConfig | null;
    projectFlowId: string;
    projectId: string;
    webhook: SmartAccessWebhookOption;
    signingSecretPreview?: string;
}): SmartAccessWebhookSigningConfig => ({
    projectFlowId,
    projectId: current?.projectId ?? projectId ?? null,
    webhookId: webhook._id,
    webhookName: webhook.name || current?.webhookName || '',
    webhookUrl: webhook.url || current?.webhookUrl || '',
    webhookActive: webhook.isActive !== false,
    hasSigningSecret: Boolean(signingSecretPreview || current?.hasSigningSecret),
    signingSecretPreview: signingSecretPreview || current?.signingSecretPreview || '',
    subscribedEvents: current?.subscribedEvents ?? [],
    availableEvents: current?.availableEvents ?? [],
});
