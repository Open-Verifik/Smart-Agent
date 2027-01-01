import type { AppFeatureOption } from '../smart-scan.types';

/** What a check is about, in the order the list shows them. */
export type CheckTopic = 'identity' | 'records' | 'work' | 'driving' | 'company' | 'other' | 'photo';

export interface CheckOption {
    feature: AppFeatureOption;
    name: string;
    topic: CheckTopic;
    /** What the check requires and this document doesn't give under that name. */
    needs: string[];
    /** Higher fits the document better. 0 means it isn't an obvious match. */
    fit: number;
}

export interface CheckGroup {
    topic: CheckTopic | 'best';
    options: CheckOption[];
}

export interface CheckDocument {
    code: string;
    category: string;
    /** Keys of the values the scan reads from the document. */
    mapKeys: string[];
}

const TOPICS: readonly CheckTopic[] = ['identity', 'records', 'work', 'driving', 'company', 'other', 'photo'];
const COMPANY_CATEGORIES = new Set(['business_document', 'tax_document', 'bank_document', 'proof_of_address']);
const BEST_SHOWN = 3;

/** The number and the kind of document are on every document, whatever name the field has. */
const ALWAYS_THERE = new Set(['documentNumber', 'documentType']);
/** "Required if not using fullName" names the field, but a name isn't the document's number. */
const NEVER_A_NUMBER = /name|nombre|apellido|sex|gender|address|domicilio|state|estado|date|fecha|birth|country|nationality|city/i;
const PHOTO_FIELD = /image|photo|^front$|^back$/i;

/**
 * The address says more than the catalog's category, which files a police record or a school
 * certificate under "identity". The first line that matches wins.
 */
const ADDRESS_TOPICS: readonly [RegExp, CheckTopic][] = [
    [/politically|\/pep\/|adverse|procuraduria\/antecedentes|dnrec|inpec|polic|contraloria|sicaac|jepms|\/paco|\/jcc|\/rui$|juzgado|rama\/proceso|sigep|contracts|deudores/, 'records'],
    [/rethus|health|adres|afiliaciones|affiliation|siged|sena\/|copnia|cpae|cpiq|\/sst\/|consejo-profesional|cedula-profesional|militar|trabajo|education|abogados|rama\/certificado|sisconmp/, 'work'],
    [/driver|conductor|licencia|vehic|vehiculo|runt|simit|fasecolda|sibga|taxi/, 'driving'],
    [/company|empresa|rues|dian|supersociedades|superfinanciera|supersolidaria|cnpj/, 'company'],
    [/ip-lookup/, 'other'],
    [/cedula|curp|\/ine$|foreigner-id|registraduria|procuraduria$|validate\/documents|\/rfc$|\/dni/, 'identity'],
];

const CATEGORY_TOPICS: Readonly<Record<string, CheckTopic>> = {
    identity: 'identity',
    identity_validation: 'identity',
    identity_verification: 'identity',
    background_check: 'records',
    criminal: 'records',
    judicial: 'records',
    legal: 'records',
    pep: 'records',
    finance: 'records',
    health: 'work',
    education: 'work',
    education_verification: 'work',
    certificates: 'work',
    professional_license: 'work',
    military: 'work',
    transit: 'driving',
    vehicle: 'driving',
    autodata: 'driving',
    business: 'company',
    company: 'company',
    rm: 'company',
};

/** An address without its version and country: "v2/mx/ine" is "/ine". */
const pathOf = (feature: AppFeatureOption): string =>
    `/${(feature.url ?? '').toLowerCase().replace(/^https?:\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '').replace(/^v\d+\//, '').replace(/^[a-z]{2}\//, '')}`;

const dependenciesOf = (feature: AppFeatureOption) =>
    Array.isArray(feature.dependencies) ? feature.dependencies : [];

const valuesOf = (dependency: { enum?: string[] | null }): string[] =>
    (Array.isArray(dependency.enum) ? dependency.enum : []).map((value) => String(value).trim().toUpperCase()).filter(Boolean);

export const topicOf = (feature: AppFeatureOption): CheckTopic => {
    // A scan sends what it read, not the picture.
    if (dependenciesOf(feature).some((dependency) => dependency.required && PHOTO_FIELD.test(dependency.field))) return 'photo';
    const path = pathOf(feature);
    const byAddress = ADDRESS_TOPICS.find(([pattern]) => pattern.test(path));
    return byAddress?.[1] ?? CATEGORY_TOPICS[(feature.baseCategory ?? '').trim().toLowerCase()] ?? 'other';
};

/** "Mexico - INE Validation" under a Mexican document is "INE Validation". Empty for a few that are only "Mexico - Mexico". */
export const checkName = (feature: AppFeatureOption, lang = ''): string => {
    const name = ((lang === 'es' && feature.nameES) || feature.name || feature.code || '').trim();
    const [first, ...rest] = name.split(/\s+[-–—]\s+/);
    const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const country = plain(feature.country ?? '');
    if (plain(first) !== country || !rest.length) return name;
    const own = rest.join(' - ');
    return plain(own) === country ? '' : own;
};

export const needsOf = (feature: AppFeatureOption, mapKeys: string[]): string[] =>
    dependenciesOf(feature)
        .filter((dependency) => dependency.required && !valuesOf(dependency).length)
        .map((dependency) => dependency.field)
        .filter((field) => !ALWAYS_THERE.has(field) && !mapKeys.includes(field));

/** What a document of this category is checked against first. */
const mainTopic = (document: CheckDocument): CheckTopic => {
    if (document.category === 'license') return 'driving';
    return COMPANY_CATEGORIES.has(document.category) ? 'company' : 'identity';
};

const fitOf = (feature: AppFeatureOption, document: CheckDocument): number => {
    const dependencies = dependenciesOf(feature);
    if (topicOf(feature) !== mainTopic(document) || needsOf(feature, document.mapKeys).length) return 0;
    const segments = pathOf(feature).split('/').filter(Boolean);
    if (document.category === 'license') return /driver|conductor|licencia/.test(segments.join('/')) ? 5 : 0;

    const code = document.code.trim().toUpperCase();
    const keys = new Set(document.mapKeys.map((key) => key.toUpperCase()));
    const accepted = valuesOf(dependencies.find((dependency) => dependency.field === 'documentType') ?? {});
    let fit = 0;
    if (/^(cedula|curp|dni|ine)$/.test(segments[0] ?? '')) fit += 1;
    if (code && segments.includes(code.toLowerCase())) fit += 5;
    if (code && accepted.includes(code)) fit += accepted.length === 1 ? 3 : 2;
    else if (accepted.some((value) => keys.has(value))) fit += 2;
    // The country's own lookup has the shortest address: "/cedula", and not "/cedula/premium".
    if (fit < 2) return 0;
    return segments.length === 1 ? fit + 2 : fit;
};

const byName = (left: CheckOption, right: CheckOption) => left.name.localeCompare(right.name);

export const checkOptions = (features: AppFeatureOption[], document: CheckDocument, lang = ''): CheckOption[] =>
    features.map((feature) => ({
        feature,
        name: checkName(feature, lang),
        topic: topicOf(feature),
        needs: needsOf(feature, document.mapKeys),
        fit: fitOf(feature, document),
    }));

/** The best matches first, then one group for each topic, starting with the document's own. */
export const checkGroups = (options: CheckOption[], document: CheckDocument): CheckGroup[] => {
    const best = options
        .filter((option) => option.fit > 0)
        .sort((left, right) => right.fit - left.fit || byName(left, right))
        .slice(0, BEST_SHOWN);
    const main = mainTopic(document);
    const groups: CheckGroup[] = [main, ...TOPICS.filter((topic) => topic !== main)].map((topic) => ({
        topic,
        options: options
            .filter((option) => option.topic === topic && !best.includes(option))
            .sort((left, right) => left.needs.length - right.needs.length || byName(left, right)),
    }));
    return [{ topic: 'best' as const, options: best }, ...groups].filter((group) => group.options.length);
};

const plainText = (text: string): string =>
    text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Every word has to be somewhere in the name, the address, the code, the topic or what it asks for. */
export const searchChecks = (options: CheckOption[], text: string, topicName: (topic: CheckTopic) => string): CheckOption[] => {
    const words = plainText(text).split(/\s+/).filter(Boolean);
    if (!words.length) return options;
    return options.filter(({ feature, name, topic }) => {
        const fields = dependenciesOf(feature).map((dependency) => dependency.field);
        const all = plainText(
            [name, feature.name, feature.nameES, feature.url, feature.code, feature.description, topicName(topic), ...fields]
                .filter(Boolean)
                .join(' ')
        );
        return words.every((word) => all.includes(word));
    });
};

/** "expeditionDate" is "Expedition date", unless the document has a name for it. */
export const fieldWords = (field: string): string => {
    const words = field.replace(/[_-]+/g, ' ').replace(/([a-z\d])([A-Z])/g, '$1 $2').toLowerCase().trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * The field that holds the number a check asks for, when the document doesn't call it "documentNumber".
 * The catalog describes the number in words: "clave de elector" is the INE's "CLAVE DE ELECTOR".
 */
export const numberFieldFor = (description: string | null | undefined, fields: { name: string; mapKey: string }[]): string => {
    const words = (text: string) => ` ${plainText(text).replace(/[^a-z0-9]+/g, ' ').trim()} `;
    const asked = words(description ?? '');
    let best = { mapKey: '', length: 0 };
    for (const { name, mapKey } of fields) {
        if (!mapKey || NEVER_A_NUMBER.test(mapKey)) continue;
        // A bilingual name has both: "NOMBRE/NAME".
        for (const text of [mapKey, ...name.split('/')].map(words)) {
            const length = text.trim().length;
            if (length >= 3 && length > best.length && asked.includes(text)) best = { mapKey, length };
        }
    }
    return best.mapKey;
};
