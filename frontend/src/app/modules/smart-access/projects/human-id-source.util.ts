import type { EnrollProject } from '../../smart-enroll/projects/smart-enroll-projects.types';
import type { LinkedProjectMeta, SmartAccessLinkedProject } from './smart-access-projects.types';

/** A SmartEnroll project for people, as a possible issuer of the HumanIDs a sign-in project accepts. */
export interface HumanIdSourceOption {
    id: string;
    name: string;
    /** The project's sign-up flow is live. */
    active: boolean;
    /** HumanID is switched on in the project. */
    humanIdOn: boolean;
    /** Sign-up proves the email or the phone with a code, so sign-in can rely on it. */
    verifiesContact: boolean;
    /** The project accepts a fixed test code, so nothing entered there proves who a person is. */
    demoMode: boolean;
}

/**
 * - `off`: HumanID sign-in is off, nothing to check.
 * - `ready`: the chosen project is live and issues HumanIDs.
 * - `missing`: no project chosen.
 * - `human_id_off`: the chosen project does not issue HumanIDs yet.
 * - `demo_mode`: the chosen project is in demo mode and accepts a fixed code.
 * - `contact_unverified`: the chosen project's sign-up sends no code to an email or a phone.
 * - `inactive`: the chosen project is not live.
 * - `unknown`: the projects could not be listed, so the chosen one can't be checked here.
 */
export type HumanIdSourceState =
    | 'off'
    | 'ready'
    | 'missing'
    | 'human_id_off'
    | 'demo_mode'
    | 'contact_unverified'
    | 'inactive'
    | 'unknown';

const idOf = (value: unknown): string => {
    if (value && typeof value === 'object') return `${(value as { _id?: unknown })._id ?? ''}`.trim();
    return `${value ?? ''}`.trim();
};

/** Whether a sign-up form asks for an email or a phone and proves it with a code. */
export const verifiesContactWithCode = (signUpForm: Record<string, unknown> | null | undefined): boolean => {
    const form = signUpForm ?? {};
    const usesGateway = (gateway: unknown): boolean =>
        typeof gateway === 'string' && gateway.trim().length > 0 && gateway !== 'none';

    return (
        (form['email'] === true && usesGateway(form['emailGateway'])) ||
        (form['phone'] === true && usesGateway(form['phoneGateway']))
    );
};

/** SmartEnroll projects for people, the only kind that issues HumanIDs. Usable ones first, then by name. */
export const toHumanIdSourceOptions = (projects: EnrollProject[] | null | undefined): HumanIdSourceOption[] => {
    const options: HumanIdSourceOption[] = [];

    for (const project of projects ?? []) {
        const flows = Array.isArray(project?.projectFlows) ? project.projectFlows : [];
        const flow = flows.find((f) => f?.type === 'onboarding' && f?.target !== 'business');
        const id = idOf(project?._id);
        if (!flow || !id) continue;

        options.push({
            id,
            name: `${project.name ?? ''}`.trim() || id,
            active: flow.status === 'active',
            humanIdOn: flow.humanAuthn?.enabled === true,
            verifiesContact: verifiesContactWithCode(flow.signUpForm),
            demoMode: (project as { demoMode?: unknown }).demoMode === true,
        });
    }

    const rank = (option: HumanIdSourceOption): number =>
        (option.humanIdOn ? 0 : 4) + (option.verifiesContact && !option.demoMode ? 0 : 2) + (option.active ? 0 : 1);

    return options.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
};

/** Linked projects as the form keeps them: the project id and the sign-up redirect flag. */
export const normalizeLinkedProjects = (linked: unknown): SmartAccessLinkedProject[] => {
    if (!Array.isArray(linked)) return [];
    const seen = new Set<string>();
    const out: SmartAccessLinkedProject[] = [];

    for (const item of linked) {
        const isEntry = !!item && typeof item === 'object' && 'project' in item;
        const id = idOf(isEntry ? (item as { project?: unknown }).project : item);
        if (!id || seen.has(id)) continue;
        seen.add(id);
        out.push({ project: id, allowSignUpRedirect: isEntry && !!(item as SmartAccessLinkedProject).allowSignUpRedirect });
    }

    return out;
};

/**
 * The linked project that issues the HumanIDs: a linked SmartEnroll project for people, preferring
 * one with HumanID on. Falls back to what the saved project reports when the list is not loaded.
 */
export const pickHumanIdSourceId = (
    linked: SmartAccessLinkedProject[],
    options: HumanIdSourceOption[],
    meta: LinkedProjectMeta[] | null | undefined = []
): string | null => {
    const linkedIds = linked.map((lp) => lp.project);
    const linkedOptions = options.filter((option) => linkedIds.includes(option.id));
    const fromOptions =
        linkedOptions.find((option) => option.humanIdOn && option.verifiesContact && !option.demoMode) ??
        linkedOptions.find((option) => option.humanIdOn) ??
        linkedOptions[0];
    if (fromOptions) return fromOptions.id;

    const linkedMeta = (meta ?? []).filter(
        (m) => linkedIds.includes(idOf(m?._id)) && m.flowType === 'onboarding' && m.target !== 'business'
    );
    const fromMeta = linkedMeta.find((m) => !!m.humanAuthn) ?? linkedMeta[0];

    return fromMeta ? idOf(fromMeta._id) : null;
};

/** Replaces the linked HumanID source, keeping every other link and its sign-up redirect flag. */
export const withHumanIdSource = (
    linked: SmartAccessLinkedProject[],
    previousId: string | null,
    nextId: string | null
): SmartAccessLinkedProject[] => {
    const kept = linked.filter((lp) => lp.project !== previousId || lp.allowSignUpRedirect);
    if (!nextId || kept.some((lp) => lp.project === nextId)) return kept;

    return [...kept, { project: nextId, allowSignUpRedirect: false }];
};

/** Whether HumanID sign-in has a project that can issue its HumanIDs. */
export const resolveHumanIdSourceState = (
    humanIdOn: boolean,
    selectedId: string | null,
    options: HumanIdSourceOption[],
    optionsLoaded: boolean
): HumanIdSourceState => {
    if (!humanIdOn) return 'off';
    if (!selectedId) return 'missing';
    if (!optionsLoaded) return 'unknown';

    const selected = options.find((option) => option.id === selectedId);
    if (!selected) return 'missing';
    if (!selected.humanIdOn) return 'human_id_off';
    if (selected.demoMode) return 'demo_mode';
    if (!selected.verifiesContact) return 'contact_unverified';
    if (!selected.active) return 'inactive';

    return 'ready';
};

/** States that stop a sign-in project from moving on with HumanID sign-in on. */
export const isHumanIdSourceBlocking = (state: HumanIdSourceState): boolean =>
    state === 'missing' ||
    state === 'human_id_off' ||
    state === 'demo_mode' ||
    state === 'contact_unverified' ||
    state === 'inactive';
