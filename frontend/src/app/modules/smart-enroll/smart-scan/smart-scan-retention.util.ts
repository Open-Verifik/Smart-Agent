import type { DocumentValidationRetention } from './smart-scan.types';

export interface RetentionBadgeInfo {
    label: string;
    class: string;
    icon: string;
    tooltip: string;
}

export const isPurged = (retention?: DocumentValidationRetention | null): boolean => {
    return Boolean(retention?.purgedAt);
};

export const isNoStorage = (retention?: DocumentValidationRetention | null): boolean => {
    return retention?.mode === 'none' && !retention?.purgedAt;
};

export const isEphemeral = (retention?: DocumentValidationRetention | null): boolean => {
    return retention?.mode === 'ephemeral' && !retention?.purgedAt;
};

export const getRetentionBadge = (
    retention?: DocumentValidationRetention | null
): RetentionBadgeInfo | null => {
    if (!retention) return null;

    if (isPurged(retention)) {
        return {
            label: 'smartScan.retentionPurged',
            class: 'border border-zinc-200/90 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
            icon: 'heroicons_outline:shield-check',
            tooltip: 'smartScan.retentionPurgedTooltip',
        };
    }

    if (isNoStorage(retention)) {
        return {
            label: 'smartScan.retentionNoStorage',
            class: 'border border-zinc-200/90 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200',
            icon: 'heroicons_outline:shield-exclamation',
            tooltip: 'smartScan.retentionNoStorageTooltip',
        };
    }

    if (isEphemeral(retention)) {
        return {
            label: 'smartScan.retentionEphemeral',
            class: 'border border-zinc-200/90 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
            icon: 'heroicons_outline:clock',
            tooltip: 'smartScan.retentionEphemeralTooltip',
        };
    }

    return null;
};
