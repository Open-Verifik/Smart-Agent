import type { BusinessMemberKYCRecord, BusinessRegistrationDossier, CorporateDocumentRecord } from '../../../smart-business.types';
import { CompareRow, Finding, compareRows, nameOf, plain, sameNumber } from './company-review.util';

export interface ProofWord {
    differs: boolean;
    text: string;
}

export interface ProofRow {
    /** Translation key. */
    labelKey: string;
    /** One for each column. Empty when that source says nothing. */
    values: ProofWord[][];
}

export interface ProofPhoto {
    isPortrait: boolean;
    /** Translation key. */
    labelKey: string;
    url: string;
}

/** What a reviewer needs to see to judge one finding, without looking for it in the rest of the file. */
export interface Proof {
    /** Translation keys: what to say, in each column, when it has nothing. */
    blanks?: string[];
    /** Translation keys. */
    columns: string[];
    /** The lists with a possible match. */
    lists: string[];
    photos: ProofPhoto[];
    rows: ProofRow[];
}

const REVIEW = 'smartBusiness.review.';
const ENROLL = 'smartEnrollProjects.review.';
const COMPANY = `${REVIEW}compare.company`;
const ON_THE_ID = `${REVIEW}proof.idSays`;

const joined = (value: string): string => plain(value).replace(/\s/g, '');

/** Letters on their own belong together, so `S A S` is one word, like `S.A.S.`. */
const wordsOf = (value: string): string[] => value.match(/(?<!\S)(?:\p{L}\.?\s+)+\p{L}\.?(?!\S)|[^\s,]+/gu) || [];

/** Marks the words of `value` that `other` doesn't have, in any order and whatever their accents, capitals or dots. */
export const markWords = (value: string, other: string): ProofWord[] => {
    const known = new Set(wordsOf(other).flatMap((word) => [joined(word), ...plain(word).split(' ')]));

    return wordsOf(value).map((text) => ({
        differs: !known.has(joined(text)) && !plain(text).split(' ').every((part) => !part || known.has(part)),
        text,
    }));
};

const whole = (text: string, differs = false): ProofWord[] => (text ? [{ differs, text }] : []);

/** The reader may put more after a bar. */
export const readOnId = ({ documentValidation }: BusinessMemberKYCRecord, key: string): string => {
    const value = documentValidation?.OCRExtraction?.[key];

    return typeof value === 'string' || typeof value === 'number' ? String(value).split('|')[0].trim() : '';
};

const nameOnId = (member: BusinessMemberKYCRecord): string =>
    readOnId(member, 'fullName') || [readOnId(member, 'firstName'), readOnId(member, 'lastName')].filter(Boolean).join(' ');

const numberOnId = (member: BusinessMemberKYCRecord): string =>
    readOnId(member, 'documentNumber') || (member.documentValidation?.OCRExtraction ? String(member.documentValidation.documentNumber || '').split('|')[0].trim() : '');

const marked = (values: string[], differs: boolean): ProofWord[][] =>
    values.map((value, index) => (differs ? markWords(value, values.filter((other, at) => at !== index && other).join(' ')) : whole(value)));

/** What the company gave for a person beside what their ID says. The server's own comparison wins over this one. */
export const personFacts = (member: BusinessMemberKYCRecord): ProofRow[] => {
    const names = [nameOf(member), nameOnId(member)];
    const numbers = [member.documentNumber, numberOnId(member)];
    const birth = readOnId(member, 'dateOfBirth');
    const match = member.idMatch;
    const isAnotherNumber = match ? match.number === 'mismatch' : numbers.every(Boolean) && !sameNumber(numbers[0], numbers[1]);
    const rows: ProofRow[] = [
        { labelKey: `${ENROLL}fields.name`, values: marked(names, names.every(Boolean) && (match ? match.name === 'mismatch' : true)) },
        { labelKey: `${ENROLL}fields.documentNumber`, values: numbers.map((number) => whole(number, isAnotherNumber)) },
        // The company never gives this one, so there is nothing to compare.
        ...(birth ? [{ labelKey: `${ENROLL}fields.dateOfBirth`, values: [[], whole(birth)] }] : []),
    ];

    return rows.filter(({ values }) => values.some(({ length }) => length));
};

export const hasDifference = (rows: ProofRow[]): boolean => rows.some(({ values }) => values.some((words) => words.some(({ differs }) => differs)));

/** The face first, beside the ID it has to match. */
export const photosOf = (member: BusinessMemberKYCRecord, isAll = false): ProofPhoto[] => {
    const front = member.documentFrontUrl || member.documentUrl || member.documentValidation?.url || '';
    const back = member.documentBackUrl || member.documentValidation?.backUrl || '';
    const photos: [string, string, boolean, boolean][] = [
        [member.selfieUrl || '', 'selfie', true, true],
        [member.documentFaceUrl || '', 'portrait', true, isAll || !front],
        [front, 'front', false, true],
        [back, 'back', false, isAll],
    ];

    return photos.filter(([url, , , isShown]) => url && isShown).map(([url, key, isPortrait]) => ({ isPortrait, labelKey: `${ENROLL}photo.${key}`, url }));
};

export const isImage = ({ fileUrl, filename, mimeType }: CorporateDocumentRecord): boolean =>
    Boolean(fileUrl) && ((mimeType || '').startsWith('image/') || /\.(png|jpe?g|webp|gif)$/i.test(filename || ''));

const empty: Proof = { columns: [], lists: [], photos: [], rows: [] };

/** The column of the ID is only there once something was read on it. */
export const aboutPerson = (member: BusinessMemberKYCRecord, isAll = false): Proof => {
    const rows = personFacts(member);
    const isRead = rows.some(({ values }) => values[1].length);

    return {
        ...empty,
        blanks: [`${ENROLL}notAsked`, `${ENROLL}notRead`],
        columns: isRead ? [COMPANY, ON_THE_ID] : [COMPANY],
        photos: photosOf(member, isAll),
        rows: isRead ? rows : rows.map(({ labelKey, values }) => ({ labelKey, values: [values[0]] })),
    };
};

const aboutAnswer = (member: BusinessMemberKYCRecord): Proof => {
    if (member.ownAnswer?.answer === 'different_share') {
        const shares = [member.ownershipPercentage || 0, member.ownAnswer.statedShare ?? 0];

        return { ...empty, columns: [COMPANY, `${REVIEW}proof.ownerSays`], rows: [{ labelKey: `${REVIEW}proof.share`, values: shares.map((share) => whole(`${share}%`, true)) }] };
    }

    // The reviewer has to talk to someone, so this is how the company says to reach them.
    const contact: ProofRow[] = [
        { labelKey: `${REVIEW}details.email`, values: [whole(member.email)] },
        { labelKey: `${REVIEW}details.phone`, values: [whole(member.phone)] },
    ];

    return { ...empty, columns: [COMPANY], rows: contact.filter(({ values }) => values[0].length) };
};

const aboutPaper = ({ company }: BusinessRegistrationDossier, paper: CorporateDocumentRecord): Proof => {
    const { legalName = '', taxId = '' } = paper.ocrData || {};
    const given = [company.taxId, company.checkDigit].filter(Boolean).join('-');
    const isAnotherNumber = Boolean(taxId && company.taxId) && !sameNumber(company.taxId, taxId);
    const rows: ProofRow[] = [
        ...(legalName ? [{ labelKey: `${REVIEW}compare.name`, values: marked([company.legalName, legalName], true) }] : []),
        ...(taxId ? [{ labelKey: `${REVIEW}compare.taxNumber`, values: [given, taxId].map((number) => whole(number, isAnotherNumber)) }] : []),
    ];

    return {
        ...empty,
        columns: rows.length ? [COMPANY, `${REVIEW}proof.paperSays`] : [],
        photos: isImage(paper) ? [{ isPortrait: false, labelKey: '', url: paper.fileUrl }] : [],
        rows,
    };
};

/** The same facts as the table below, but only the ones this finding is about and only the sources that say something. */
const aboutFacts = (dossier: BusinessRegistrationDossier, facts: CompareRow['fact'][], day: (value: string) => string): Proof => {
    const sources = ['company', 'registry', 'paper'] as const;
    const rows = compareRows(dossier)
        .filter(({ fact }) => facts.includes(fact))
        .map((row) => (row.fact === 'founded' ? { ...row, company: day(row.company), paper: day(row.paper), registry: day(row.registry) } : row));
    const known = sources.filter((source) => rows.some((row) => row[source]));

    return {
        ...empty,
        columns: known.map((source) => `${REVIEW}compare.${source}`),
        rows: rows.map((row) => ({
            labelKey: `${REVIEW}compare.${row.fact}`,
            values: known.map((source) => {
                if (row.verdict !== 'look' || !row[source] || !row.company) return whole(row[source]);
                if (row.fact === 'taxNumber' || row.fact === 'founded') return whole(row[source], true);

                if (source !== 'company') return markWords(row[source], row.company);

                // A word of the company's is marked when any of the others doesn't have it.
                const others = [row.registry, row.paper].filter(Boolean).map((other) => markWords(row.company, other));

                return others[0].map((word, index) => ({ ...word, differs: others.some((words) => words[index].differs) }));
            }),
        })),
    };
};

const FACTS: Record<string, CompareRow['fact'][]> = {
    address: ['address'],
    nothingAsked: ['name', 'taxNumber'],
    registryInactive: ['name', 'taxNumber', 'founded'],
    registryName: ['name', 'taxNumber'],
    registryNotAsked: ['name', 'taxNumber'],
    registryNotCovered: ['name', 'taxNumber'],
    registryUnknown: ['name', 'taxNumber'],
    signer: ['signs'],
};

/** Null when there is nothing to show beyond what the finding already says. */
export const proofOf = (dossier: BusinessRegistrationDossier, { id, member, paper, params }: Finding, day: (value: string) => string = (value) => value): Proof | null => {
    if (paper) return aboutPaper(dossier, paper);
    if (id === 'listHit') {
        const name = String(params['name']);
        const lists = (dossier.review?.checks || []).filter((check) => check.answer === 'hit' && check.name === name).map(({ code }) => code);

        return { ...(member ? aboutPerson(member) : aboutFacts(dossier, ['name', 'taxNumber'], day)), lists: [...new Set(lists)] };
    }
    if (member) return id.startsWith('says') ? aboutAnswer(member) : aboutPerson(member);
    if (FACTS[id]) return aboutFacts(dossier, FACTS[id], day);

    return null;
};
