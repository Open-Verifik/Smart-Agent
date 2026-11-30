import type { AccessProject, AccessProjectFlow } from './smart-access-projects.types';

/**
 * Normalizes `projectFlows` which may arrive as an array, a single object (on v3 create), or null/undefined/string.
 */
export const normalizeProjectFlows = (raw: unknown): AccessProjectFlow[] => {
    if (Array.isArray(raw)) {
        return raw.filter((item): item is AccessProjectFlow => !!item && typeof item === 'object');
    }
    if (raw && typeof raw === 'object') {
        return [raw as AccessProjectFlow];
    }
    return [];
};

/**
 * Resolves the active Smart Access (login-type) flow, matching client-panel ProjectV3 primaryFlowType `login`.
 */
export const smartAccessLoginFlow = (project: AccessProject | null | undefined): AccessProjectFlow | null => {
    const flows = normalizeProjectFlows(project?.projectFlows);
    if (!flows.length) return null;
    const loginFlows = flows.filter((f) => f.type === 'login');
    if (!loginFlows.length) return null;
    const active = loginFlows.find((f) => f.status && f.status !== 'draft');
    return active ?? loginFlows[0];
};

export const projectHasLoginFlow = (project: AccessProject): boolean =>
    normalizeProjectFlows(project?.projectFlows).some((f) => f.type === 'login');
