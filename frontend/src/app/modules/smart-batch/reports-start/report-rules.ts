import type { AppFeature } from '../smart-batch.service';
import type { GuideEntity } from '../visita-guide/visita-guide.catalog';

/**
 * What the reports of reports.verifik.co ask for and which sources answer for each document. Same rules as
 * verifik-backend `ReportsB2c/services/colombia-person-report.sources.js` and the site's `lib/plate.ts` and
 * `lib/person-countries.ts`: change them together.
 */

const REGISTRY = 'colombia_api_identity_lookup_registraduria';
const REGISTRY_STATUS = 'colombia_api_identity_lookup_vigencia';
const GENERAL_IDENTITY = 'colombia_api_identity_lookup';
const POLICE = 'colombia_special_api_police_identity_lookup';
export const CORRECTIVE_MEASURES = 'colombia_api_police_rnmc';
const PERU_CITIZEN = 'peru_identity_lookup_v3';
const PERU_FOREIGNER = 'peru_api_identity_ce_foreigner_id';

const FORMS: Record<string, readonly string[]> = {
    co_citizen: ['CC', 'CE', 'PPT', 'PEP', 'NIT'],
    co_vehicle: ['CC', 'CE', 'NIT', 'PPT', 'PA'],
    pe_citizen: ['DNI', 'CE'],
};

/** Document types each source answers for. A source that isn't here takes any. */
const ACCEPTED: Record<string, readonly string[]> = {
    [POLICE]: ['CC', 'CE', 'PPT', 'PA'],
    [CORRECTIVE_MEASURES]: ['CC', 'CE', 'PPT', 'PA'],
    colombia_api_criminal_history: ['CC', 'CE', 'PPT', 'PEP', 'NIT'],
    colombia_api_judicial_processes: ['CC', 'NIT'],
    colombia_api_delinquent_debtors: ['CC', 'CE', 'PPT', 'NIT', 'PA'],
    colombia_api_adres: ['CC', 'CE', 'PPT', 'PEP', 'PA'],
    colombia_inpec_lookup: ['CC'],
    colombia_pep_lookup: ['CC', 'NIT'],
    api_colombia_contracts: ['CC', 'NIT'],
    peru_api_driver_license_lookup: ['DNI'],
    peru_api_pep: ['DNI', 'CE'],
};

/** What was typed that changes which sources can answer. */
export interface TypedDocument {
    type: string;
    /** The document's issue date was given. */
    issueDate: boolean;
}

export const documentTypesFor = (iso: string, entity: GuideEntity): readonly string[] => FORMS[`${iso}_${entity}`] ?? [];

/** The box is offered when one more source could answer with it. */
export const takesIssueDate = (iso: string, entity: GuideEntity, features: readonly AppFeature[], type: string): boolean =>
    iso === 'co' &&
    entity === 'citizen' &&
    features.some((feature) => feature.code === POLICE) &&
    ACCEPTED[CORRECTIVE_MEASURES].includes(type);

/**
 * The sources of a level that can answer for this document. The ones that can't are left out and not
 * charged. The registry that identifies the person changes with the document too.
 */
export const sourcesForDocument = (
    features: readonly AppFeature[],
    catalog: readonly AppFeature[],
    iso: string,
    entity: GuideEntity,
    typed: TypedDocument
): AppFeature[] => {
    if (entity !== 'citizen' || !documentTypesFor(iso, entity).length) return [...features];
    const find = (code: string): AppFeature[] =>
        catalog.filter((feature) => feature.code === code && feature.runnable !== false).slice(0, 1);
    return features
        .flatMap((feature) => {
            if (feature.code === GENERAL_IDENTITY && typed.type === 'CC') {
                const registry = find(REGISTRY);
                return registry.length ? [...registry, ...find(REGISTRY_STATUS)] : [feature];
            }
            if (feature.code === PERU_CITIZEN && typed.type === 'CE') return find(PERU_FOREIGNER);
            if (feature.code === POLICE && typed.issueDate) return [feature, ...find(CORRECTIVE_MEASURES)];
            return [feature];
        })
        .filter((feature) => ACCEPTED[feature.code]?.includes(typed.type) ?? true);
};

const PLATE = /^[A-Z]{3}\d{2}[A-Z\d]$/;
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export const isPastDate = (value: string): boolean => {
    const match = DATE.exec(value);
    if (!match) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.getUTCDate() === Number(match[3]) && Number(match[1]) >= 1900 && date.getTime() < Date.now();
};

export type FormProblem = 'plate' | 'number' | 'dni' | 'residentCard' | 'date';

/** What is wrong with something typed, so nobody pays for a lookup that is sure to fail. */
export const problemWith = (
    key: string,
    value: string,
    documentType: string,
    iso: string,
    entity: GuideEntity
): FormProblem | null => {
    if (key === 'plate') return iso === 'co' && !PLATE.test(value) ? 'plate' : null;
    if (key !== 'documentNumber' || !documentTypesFor(iso, entity).length) return null;
    if (iso === 'pe') {
        if (documentType === 'DNI') return /^\d{8}$/.test(value) ? null : 'dni';
        return /^[A-Z\d]{9}$/i.test(value) ? null : 'residentCard';
    }
    const digitsOnly = ['CC', 'NIT', 'PPT'].includes(documentType);
    return (digitsOnly ? /^\d{4,15}$/ : /^[A-Z\d]{4,15}$/i).test(value) ? null : 'number';
};
