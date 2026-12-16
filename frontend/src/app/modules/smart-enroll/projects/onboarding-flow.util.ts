import type { EnrollProject, EnrollProjectFlow } from './smart-enroll-projects.types';

export type EnrollModeBadge =
    | 'full_kyc'
    | 'kyc_human_id'
    | 'biometric_only'
    | 'legacy_human_id';

export type EnrollModeFilter = 'all' | 'full_kyc' | 'human_id';

/**
 * True when the project is a personal SmartEnroll (`onboarding`) or merged legacy `humanAuthn`
 * project and NOT a SmartBusiness (`business`) KYB project.
 */
export const projectHasOnboardingFlow = (project: EnrollProject): boolean => {
    if (project.target === 'business') {
        return false;
    }
    const flows = project.projectFlows ?? [];
    if (flows.some((flow: EnrollProjectFlow) => flow.target === 'business')) {
        return false;
    }
    return flows.some(
        (flow: EnrollProjectFlow) => flow.type === 'onboarding' || flow.type === 'humanAuthn'
    );
};

/**
 * Picks the primary personal flow for a SmartEnroll project:
 * prefers an active `onboarding` flow, then any `onboarding` flow,
 * then an active legacy `humanAuthn` flow, then any `humanAuthn` flow.
 */
export const pickPrimaryEnrollFlow = (project: EnrollProject): EnrollProjectFlow | null => {
    const flows = project?.projectFlows ?? [];
    if (!flows.length) return null;

    const onboardingFlows = flows.filter((f) => f.type === 'onboarding');
    if (onboardingFlows.length) {
        return onboardingFlows.find((f) => f.status && f.status !== 'draft') ?? onboardingFlows[0];
    }

    const humanAuthnFlows = flows.filter((f) => f.type === 'humanAuthn');
    if (humanAuthnFlows.length) {
        return humanAuthnFlows.find((f) => f.status && f.status !== 'draft') ?? humanAuthnFlows[0];
    }

    return flows.find((f) => f.status && f.status !== 'draft') ?? flows[0];
};

/**
 * Resolves the primary mode badge for a unified SmartEnroll project card / detail header.
 */
export const resolveEnrollModeBadge = (project: EnrollProject): EnrollModeBadge => {
    const flow = pickPrimaryEnrollFlow(project);
    if (!flow) return 'full_kyc';

    if (flow.type === 'humanAuthn') {
        return 'legacy_human_id';
    }

    const humanAuthnEnabled = Boolean(flow.humanAuthn?.enabled);
    if (!humanAuthnEnabled) {
        return 'full_kyc';
    }

    return flow.steps?.['document'] === 'skip' ? 'biometric_only' : 'kyc_human_id';
};

/**
 * True when HumanID is active (legacy or unified) and uses Active User liveness mode.
 */
export const isActiveUserHumanId = (project: EnrollProject): boolean => {
    const flow = pickPrimaryEnrollFlow(project);
    if (!flow) return false;
    const isHumanId = flow.type === 'humanAuthn' || Boolean(flow.humanAuthn?.enabled);
    return isHumanId && flow.humanAuthn?.mode === 'active_user';
};

/**
 * Filter predicate for the unified SmartEnroll project list filter pills.
 */
export const matchesEnrollModeFilter = (
    project: EnrollProject,
    filter: EnrollModeFilter
): boolean => {
    if (filter === 'all') return true;
    const mode = resolveEnrollModeBadge(project);
    if (filter === 'full_kyc') {
        return mode === 'full_kyc' || mode === 'kyc_human_id';
    }
    return mode === 'kyc_human_id' || mode === 'biometric_only' || mode === 'legacy_human_id';
};
