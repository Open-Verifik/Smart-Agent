import { FleetAsset, FleetAssetState } from '../smart-fleet.service';

/**
 * Dispatch readiness of one asset. Same rule as the server, which counts the dashboard totals:
 * - `grounded`: an open critical alert, or an expired or rejected document.
 * - `unchecked`: the mandatory document (SOAT or driver license) has no proof of being valid.
 * - `expiring`: proven, but something needs attention within 30 days.
 * - `compliant`: proven and nothing pending.
 */
export type DispatchStatus = 'compliant' | 'expiring' | 'grounded' | 'unchecked';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const EXPIRING_DAYS = 30;

const OK_STATUSES: Record<string, string[]> = {
    soat: ['VIGENTE'],
    rtm: ['APROBADA', 'VIGENTE'],
    driver_license: ['ACTIVA', 'VIGENTE'],
};

function documentState(state: FleetAssetState | undefined, checkType: string, now: number) {
    const status = typeof state?.status === 'string' ? state.status.trim().toUpperCase() : '';
    const expiresAt = state?.expiresAt ? new Date(String(state.expiresAt)).getTime() : NaN;
    const isRejected = Boolean(status) && !OK_STATUSES[checkType].includes(status);
    const isExpired = expiresAt < now;

    return {
        isInvalid: isRejected || isExpired,
        isProven: !isRejected && !isExpired && (Boolean(status) || expiresAt >= now),
        isExpiring: expiresAt >= now && expiresAt <= now + EXPIRING_DAYS * MS_PER_DAY,
    };
}

export function dispatchStatusOf(asset: FleetAsset, now = Date.now()): DispatchStatus {
    const isDriver = asset.type === 'driver';
    const state = asset.lastKnownState ?? {};
    const required = documentState(
        isDriver ? state['driver_license'] : state['soat'],
        isDriver ? 'driver_license' : 'soat',
        now
    );
    /** A missing RTM does not block "compliant": new vehicles are exempt during their first years. */
    const documents = isDriver ? [required] : [required, documentState(state['rtm'], 'rtm', now)];

    if ((asset.alertCounts?.critical ?? 0) > 0 || documents.some((document) => document.isInvalid)) {
        return 'grounded';
    }

    if (!required.isProven) return 'unchecked';

    const fines = state[isDriver ? 'driver_fines' : 'comparendos']?.count ?? 0;
    const needsAttention =
        (asset.alertCounts?.warning ?? 0) > 0 || fines > 0 || documents.some((document) => document.isExpiring);

    return needsAttention ? 'expiring' : 'compliant';
}
