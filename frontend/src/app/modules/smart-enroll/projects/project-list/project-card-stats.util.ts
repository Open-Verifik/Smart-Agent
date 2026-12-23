import type { AppRegistrationFunnel } from '../smart-enroll-projects.types';

const COMPLETED_STATUSES = new Set(['COMPLETED', 'COMPLETED_WITHOUT_KYC']);

export interface ProjectCardStats {
    total: number;
    completed: number;
    /** 0-100, or null when the project has no enrollments yet. */
    completionRate: number | null;
}

export const summarizeFunnel = (funnel: AppRegistrationFunnel | null | undefined): ProjectCardStats => {
    const total = Math.max(0, Number(funnel?.total) || 0);
    const completed = (funnel?.byStatus ?? []).reduce(
        (acc, bucket) =>
            COMPLETED_STATUSES.has(String(bucket.label).toUpperCase()) ? acc + (Number(bucket.count) || 0) : acc,
        0
    );
    return {
        total,
        completed,
        completionRate: total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : null,
    };
};
