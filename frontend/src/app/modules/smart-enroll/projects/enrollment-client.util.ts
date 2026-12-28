import { environment } from '../../../../environments/environment';
import { EnrollProject, EnrollProjectFlow } from './smart-enroll-projects.types';

export type EnrollmentClient = 'legacy' | 'v2' | 'v4';

export type EnrollmentBlocker =
    | 'business'
    | 'extraFields'
    | 'zeroKnowledge'
    | 'taxInformation'
    | 'representatives'
    | 'signature';

interface FlowShape {
    target?: string;
    signUpForm?: {
        additionalFields?: unknown[];
        allowAdditionalFields?: boolean;
    };
    documents?: {
        criminalHistoryVerification?: boolean;
        informationVerification?: boolean;
        screening?: boolean;
        documentTypes?: Array<{ configurations?: Array<{ active?: boolean; documentCategory?: string }> }>;
    };
    business?: {
        criminalHistoryVerification?: boolean;
        informationVerification?: boolean;
        screening?: boolean;
        documentTypes?: Array<{ configurations?: Array<{ active?: boolean; documentCategory?: string }> }>;
    };
    liveness?: { kycType?: string };
    representatives?: unknown;
    steps?: { legalRepresentative?: string; form?: string };
    onboardingSettings?: { enrollmentClient?: string; verifyStyle?: string; requiresSignature?: boolean };
    verifyStyle?: string;
}

const VERIFY_STYLE_IDS = ['a', 'b', 'c', 'd', 'e', 'f'];

export const VERIFY_STYLE_LABELS: Record<string, { en: string; es: string }> = {
    a: { en: 'Forest', es: 'Bosque' },
    b: { en: 'Editorial', es: 'Editorial' },
    c: { en: 'Paper', es: 'Papel' },
    d: { en: 'Vault', es: 'Bóveda' },
    e: { en: 'Porcelain', es: 'Porcelana' },
    f: { en: 'Notebook', es: 'Cuaderno' },
};

/** Keeps a saved look. An empty or unknown value stays empty so nothing is written back. */
export const savedVerifyStyle = (value: unknown): string => {
    const id = String(value || '').trim().toLowerCase();

    return VERIFY_STYLE_IDS.includes(id) ? id : '';
};

export const readVerifyStyle = (
    flow: { onboardingSettings?: unknown; verifyStyle?: string } | null | undefined
): string => {
    const settings = flow?.onboardingSettings as
        | { verifyStyle?: unknown }
        | undefined;

    return savedVerifyStyle(settings?.verifyStyle || (flow as any)?.verifyStyle);
};

export const readEnrollmentClient = (
    flow: { onboardingSettings?: unknown; verifyStyle?: string } | null | undefined
): EnrollmentClient => {
    const settings = flow?.onboardingSettings as
        | { enrollmentClient?: string; verifyStyle?: string }
        | undefined;

    const style = savedVerifyStyle(settings?.verifyStyle || (flow as any)?.verifyStyle);

    // The style stays saved behind v4, so v4 is read first.
    if (settings?.enrollmentClient === 'v4') return environment.smartEnrollV4Available ? 'v4' : 'v2';
    if (settings?.enrollmentClient === 'v2' || Boolean(style)) return 'v2';

    return 'legacy';
};

const SEGMENTS = { legacy: 'sign-up', v2: 'verify', v4: 'v4' } as const;

export const enrollmentSegment = (client: EnrollmentClient): 'sign-up' | 'verify' | 'v4' => SEGMENTS[client];

type LinkedFlow = { humanAuthn?: { enabled?: boolean } | null; onboardingSettings?: unknown; type?: string; verifyStyle?: string };

/** The design a project's visitors see. HumanID projects never had the legacy pages. */
export const flowEnrollmentClient = (flow: LinkedFlow | null | undefined): EnrollmentClient => {
    const client = readEnrollmentClient(flow);
    const isHumanId = flow?.type === 'humanAuthn' || Boolean(flow?.humanAuthn?.enabled);

    return client === 'legacy' && isHumanId ? 'v2' : client;
};

export const liveEnrollmentPath = (project: EnrollProject, flow: EnrollProjectFlow | null): string => {
    return `/${enrollmentSegment(readEnrollmentClient(flow))}/${project._id}`;
};

/** v4 is for people, not companies, and stays hidden where it isn't hosted yet. */
export const canChooseV4 = (flowType: unknown, target: unknown): boolean =>
    environment.smartEnrollV4Available && flowType === 'onboarding' && target !== 'business';

export const enrollmentBlockers = (flow: FlowShape | null | undefined): EnrollmentBlocker[] => {
    if (!flow) return [];

    const blockers: EnrollmentBlocker[] = [];

    if (flow.liveness?.kycType === 'zero_knowledge') blockers.push('zeroKnowledge');
    if (hasCategory(flow.documents?.documentTypes, 'tax_document')) {
        blockers.push('taxInformation');
    }
    if (flow.steps?.form && flow.steps.form !== 'skip') blockers.push('signature');
    if (flow.onboardingSettings?.requiresSignature) blockers.push('signature');

    return blockers;
};

const hasCategory = (
    types: Array<{ configurations?: Array<{ active?: boolean; documentCategory?: string }> }> | undefined,
    category: string
): boolean => {
    return (types || []).some((type) =>
        (type.configurations || []).some((config) => config.active !== false && config.documentCategory === category)
    );
};

