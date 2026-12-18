/**
 * Pure ZelfCheck helpers (no Angular imports, so they are unit-tested
 * directly with Vitest).
 *
 * Plan numbers mirror the backend slice
 * (`Repositories/ZelfCheck/middlewares/zelfcheck-plan.middleware.js`):
 * Free 1,000 / Growth 5,000 / Scale 25,000 included verifications per
 * period; overage is billed, never a hard block.
 */
import type { ZelfCheckPlan } from './zelfcheck.models';

export interface ZelfCheckPlanInfo {
    included: number;
    /** Null when the plan has no overage price (Free). */
    overageUsd: number | null;
    priceUsd: number;
}

export const ZELFCHECK_PLANS: Record<ZelfCheckPlan, ZelfCheckPlanInfo> = {
    free: { included: 1000, overageUsd: null, priceUsd: 0 },
    growth: { included: 5000, overageUsd: 0.05, priceUsd: 49 },
    scale: { included: 25000, overageUsd: 0.03, priceUsd: 299 },
};

/** Launch domain for the ZelfCheck widget (check.humanauthn.com). */
export const ZELFCHECK_WIDGET_HOST = 'https://check.humanauthn.com';

/**
 * Overage amount in USD for a plan + usage count. 0 when the plan has no
 * overage price or usage is within the included count. Rounded to cents,
 * same as the backend.
 */
export function overageAmountUsd(plan: ZelfCheckPlan, used: number): number {
    const info = ZELFCHECK_PLANS[plan] ?? ZELFCHECK_PLANS.free;
    if (info.overageUsd == null) return 0;
    const overage = Math.max(0, used - info.included);
    return Math.round(overage * info.overageUsd * 100) / 100;
}

/** Usage as a 0–100 percentage of the included count (capped at 100). */
export function usagePercent(used: number, included: number): number {
    if (included <= 0) return used > 0 ? 100 : 0;
    return Math.min(100, Math.round((used / included) * 100));
}

/** Short display form of a verification nullifier (a hash, not a person). */
export function formatNullifier(nullifier: string): string {
    if (!nullifier) return '';
    return nullifier.length > 16 ? `${nullifier.slice(0, 8)}…${nullifier.slice(-4)}` : nullifier;
}

/**
 * Normalize free-form domain input (comma / newline / space separated)
 * into deduplicated lowercase hostnames. Mirrors the backend's
 * `normalizeDomain`: schemes, paths, ports and trailing dots are dropped.
 */
export function normalizeDomainInput(raw: string): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const piece of raw.split(/[\s,;]+/)) {
        let domain = piece.trim().toLowerCase();
        if (!domain) continue;
        domain = domain.replace(/^https?:\/\//, '').split('/')[0].split(':')[0];
        domain = domain.replace(/^\.+|\.+$/g, '');
        if (!domain || !domain.includes('.')) continue;
        if (!seen.has(domain)) {
            seen.add(domain);
            out.push(domain);
        }
    }
    return out;
}

/**
 * Embed snippet for a site. The widget script is served from the launch
 * domain; `data-api` points the widget at the Verifik API origin so
 * sessions are created against `/v2/zelfcheck/sessions`. The secret is
 * never part of the snippet — only the public site key.
 */
export function buildWidgetSnippet(siteKey: string, apiUrl: string): string {
    return [
        `<script src="${ZELFCHECK_WIDGET_HOST}/widget.js" data-api="${apiUrl}"></script>`,
        `<div class="zelfcheck" data-sitekey="${siteKey}" data-action="signup"></div>`,
    ].join('\n');
}
