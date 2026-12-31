import type { DocumentType, DocumentTypeField, PromptTemplate } from '../../smart-scan.types';

/** One document of the catalog: a document type, or an API prompt template with no document type. */
export interface CatalogCard {
    id: string;
    name: string;
    code: string;
    country: string;
    category: string;
    fields: DocumentTypeField[];
    frontImage?: string;
    backImage?: string;
    owned: boolean;
    unlinkedPrompt: boolean;
    requiresBackSide?: boolean;
    documentType?: DocumentType;
    promptTemplate?: PromptTemplate;
}

/** The templates name the same field in different ways. Texts are under `templateCatalog.field`. */
const FIELD_KEYS: Readonly<Record<string, readonly string[]>> = {
    number: ['documentNumber'],
    licenseNumber: ['licenseNumber'],
    lastName: ['lastName'],
    secondLastName: ['secondLastName'],
    firstName: ['firstName'],
    middleName: ['middleName'],
    fullName: ['fullName'],
    born: ['dateOfBirth'],
    birthplace: ['placeOfBirth'],
    birthCountry: ['countryOfBirth'],
    issued: ['dateOfIssue', 'issueDate', 'dateOfExpedition', 'dateAndPlaceOfIssue'],
    expires: ['dateOfExpiry', 'expiryDate', 'expirationDate'],
    registered: ['dateOfRegistration', 'registrationDate'],
    authority: ['issuingAuthority'],
    sex: ['sex'],
    height: ['height'],
    weight: ['weight'],
    eyes: ['eyes', 'eyeColor'],
    hair: ['hair', 'hairColor'],
    blood: ['bloodType', 'bloodGroup'],
    rh: ['rhFactor'],
    nationality: ['nationality'],
    marital: ['maritalStatus', 'civilStatus'],
    address: ['address'],
    city: ['city', 'municipality'],
    region: ['department', 'province'],
    country: ['country'],
    signature: ['signature'],
    mrz: ['mrz'],
    notes: ['observations', 'remarks'],
    licenseClass: ['class', 'category', 'categories', 'licenseCategory'],
    restrictions: ['restrictions', 'restriction'],
    endorsements: ['endorsements', 'endorsement'],
    donor: ['organDonor', 'donorStatus', 'donor', 'organDonorStatus', 'organDonation'],
    veteran: ['veteranStatus', 'veteran'],
    control: ['documentDiscriminator', 'dd', 'ddRef', 'ddNumber', 'referenceNumber'],
    serial: ['serialNumber'],
    plate: ['plate'],
    vin: ['vin'],
};

const LABEL_OF = new Map(
    Object.entries(FIELD_KEYS).flatMap(([label, keys]) => keys.map((key) => [key, label]))
);

export const fieldLabelKey = (field: DocumentTypeField): string | null =>
    LABEL_OF.get(field.mapKey) ?? null;

/** "4b EXP" and "36. Nombre comercial" start with the number of the box on the document. */
const BOX_NUMBER = /^\s*\d{1,3}[a-z]{0,2}[.)]?\s+(?=\S)/i;

const sentence = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

/** A name for a field without a text of its own, from what the document calls it. */
export const readableFieldName = (field: DocumentTypeField): string => {
    const raw = (field.name || field.mapKey || '').trim();
    if (/^[a-z][A-Za-z_\d]*$/.test(raw)) {
        return sentence(
            raw
                .replace(/([a-z\d])([A-Z])/g, '$1 $2')
                .replace(/_/g, ' ')
                .toLowerCase()
        );
    }
    const words = raw.replace(BOX_NUMBER, '').replace(/[\s:]+$/, '');
    const shouted = words.length > 4 && words === words.toUpperCase();
    return sentence(shouted ? words.toLowerCase() : words);
};

/** What the document itself says next to the field, or nothing when the template doesn't know. */
export const nameOnDocument = (field: DocumentTypeField): string => {
    const name = (field.name || '').trim();
    return name === field.mapKey ? '' : name;
};

/** The page 1 of a field is the back. Without a page it is on the front. */
export const sideOf = (field: DocumentTypeField): 'front' | 'back' =>
    Number(field.page) === 1 ? 'back' : 'front';

export const plainText = (text: string | null | undefined): string =>
    (text ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’`]/g, "'")
        .toLowerCase()
        .replace(/_/g, ' ')
        .trim();

export const countryKey = (country?: string): string =>
    (country ?? '')
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, '_');

/** What kind of document it is. Texts are under `templateCatalog.kind`. */
const KIND_OF_CODE: Readonly<Record<string, string>> = {
    TI: 'idMinors',
    PPT: 'idVenezuelans',
    PEP: 'idVenezuelans',
    DRCC_FULL: 'licenseOnePhoto',
    TLCC_FULL: 'vehicleCard',
    RC: 'birthRecord',
    PA_CRP: 'residentCard',
    CIE: 'residentCard',
    CPF: 'taxCard',
    RUT: 'taxCard',
    NIF: 'taxCard',
    CURP: 'populationRecord',
};

const KIND_OF_CATEGORY: Readonly<Record<string, string>> = {
    government_id: 'idCard',
    passport: 'passport',
    license: 'license',
    criminal: 'criminalRecord',
};

export const kindOf = (card: Pick<CatalogCard, 'code' | 'category'>): string =>
    KIND_OF_CODE[card.code] ?? KIND_OF_CATEGORY[card.category] ?? 'other';

/** What people call the document, to name a country's documents in a few words. */
const SHORT_NAMES: Readonly<Record<string, string>> = {
    CC: 'Cédula',
    CCEC: 'Cédula',
    CCPA: 'Cédula',
    CCUY: 'Cédula',
    CCVE: 'Cédula',
    CI: 'Cédula',
    CIC: 'Cédula',
    CPF: 'CPF',
    CUI: 'CUI',
    CURP: 'CURP',
    DNI: 'DNI',
    DNIAR: 'DNI',
    DNIES: 'DNI',
    DNIHN: 'DNI',
    DUI: 'DUI',
    INE: 'INE',
    NIE: 'NIE',
    NIF: 'NIF',
    RUN: 'RUN',
    RUT: 'RUT',
};

/** Either a name to show as it is, a kind to translate, or a number of licenses. */
export type CountryPart = { name: string } | { kind: string } | { licenses: number };

export const partsOf = (cards: readonly CatalogCard[]): CountryPart[] => {
    const names: CountryPart[] = [];
    const kinds: CountryPart[] = [];
    const seen = new Set<string>();
    let licenses = 0;
    for (const card of cards) {
        if (card.category === 'license') {
            if (kindOf(card) !== 'vehicleCard') licenses++;
            continue;
        }
        const name = SHORT_NAMES[card.code];
        const id = name ?? kindOf(card);
        if (seen.has(id)) continue;
        seen.add(id);
        if (name) names.push({ name });
        else kinds.push({ kind: id });
    }
    if (licenses) kinds.push(licenses === 1 ? { kind: 'license' } : { licenses });
    return [...names, ...kinds];
};

/** Which drawing stands in for a document without a picture. */
export const drawingOf = (
    card: Pick<CatalogCard, 'code' | 'category'>
): 'vehicle' | 'paper' | 'id' => {
    const kind = kindOf(card);
    if (kind === 'vehicleCard') return 'vehicle';
    return ['birthRecord', 'populationRecord', 'criminalRecord', 'other'].includes(kind)
        ? 'paper'
        : 'id';
};

export interface CatalogMatch {
    card: CatalogCard;
    /** What the document calls the field that was searched, when a field was found. */
    onDocument: string;
    /** Its label in the list of fields. */
    label: string;
}

export interface CatalogSearch {
    matches: CatalogMatch[];
    /** The search found a field that documents show, and not documents by their name. */
    byField: boolean;
}

export interface CatalogWords {
    country: (card: CatalogCard) => string;
    kind: (card: CatalogCard) => string;
    field: (field: DocumentTypeField) => string;
}

/** Looks for the document or the country first, and for a field only when neither has that name. */
export const searchCatalog = (
    cards: readonly CatalogCard[],
    query: string,
    words: CatalogWords
): CatalogSearch => {
    const wanted = plainText(query);
    if (!wanted) return { matches: [], byField: false };
    const has = (...texts: Array<string | undefined>) =>
        texts.some((text) => plainText(text).includes(wanted));

    const named = cards.filter((card) =>
        has(
            card.name,
            card.code,
            words.country(card),
            card.country,
            words.kind(card),
            SHORT_NAMES[card.code]
        )
    );
    if (named.length) {
        return {
            matches: named.map((card) => ({ card, onDocument: '', label: '' })),
            byField: false,
        };
    }

    const matches: CatalogMatch[] = [];
    for (const card of cards) {
        const found =
            card.fields.find((field) => plainText(words.field(field)).startsWith(wanted)) ??
            card.fields.find((field) => has(words.field(field), field.name, field.mapKey));
        if (found)
            matches.push({ card, onDocument: nameOnDocument(found), label: words.field(found) });
    }
    return { matches, byField: true };
};

export interface CountryGroup {
    key: string;
    matches: CatalogMatch[];
}

/** Groups by country: the open one first, then the ones with most documents. */
export const groupByCountry = (matches: readonly CatalogMatch[], first: string): CountryGroup[] => {
    const groups = new Map<string, CatalogMatch[]>();
    for (const match of matches) {
        const key = countryKey(match.card.country);
        groups.set(key, [...(groups.get(key) ?? []), match]);
    }
    return [...groups]
        .map(([key, rows]) => ({ key, matches: rows }))
        .sort(
            (left, right) =>
                Number(right.key === first) - Number(left.key === first) ||
                right.matches.length - left.matches.length
        );
};
