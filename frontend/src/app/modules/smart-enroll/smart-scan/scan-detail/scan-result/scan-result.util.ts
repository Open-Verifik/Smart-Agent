import { DateTime } from 'luxon';
import type { CedulaBarcodeValidation } from '../../../projects/barcode-validation-panel.component';
import { mrzVerdictOf, type MrzValidation } from '../../../projects/mrz-validation.util';
import {
    buildForensicPipelines,
    type ForensicPipelineKey,
} from '../../document-liveness/document-liveness-forensics.util';
import { isPurged } from '../../smart-scan-retention.util';
import type {
    DocumentClassification,
    DocumentLivenessResult,
    DocumentValidation,
    SmartCheckResult,
} from '../../smart-scan.types';

/** What the page says. Each one has a title and a text under `scanResult`. */
export type ScanOutcome =
    // Nothing useful was read
    | 'notChosen'
    | 'otherDocument'
    | 'numberUnread'
    | 'typeUnknown'
    | 'failed'
    | 'erased'
    // Read, and marked as failed without a reason
    | 'rejected'
    // The data can't be trusted as it is
    | 'sidesMismatch'
    | 'duplicate'
    | 'otherPerson'
    | 'screen'
    | 'copy'
    | 'face'
    | 'edited'
    | 'notReal'
    | 'barcodeMismatch'
    | 'mrzMismatch'
    | 'review'
    | 'expired'
    | 'notFound'
    // The document was read
    | 'checkUnloaded'
    | 'unchecked'
    | 'uncheckable'
    | 'almost'
    | 'passed';

const UNREAD: ReadonlySet<ScanOutcome> = new Set<ScanOutcome>([
    'notChosen',
    'otherDocument',
    'numberUnread',
    'typeUnknown',
    'failed',
]);
const FAKE: ReadonlySet<ScanOutcome> = new Set<ScanOutcome>(['screen', 'copy', 'face', 'edited', 'notReal']);

export const isUnread = (outcome: ScanOutcome): boolean => UNREAD.has(outcome);
export const isFake = (outcome: ScanOutcome): boolean => FAKE.has(outcome);

/** Reasons the server gives for a failed scan. Any other one can be a raw message, so it is not shown. */
const OUTCOME_OF_REASON: Readonly<Record<string, ScanOutcome>> = {
    document_number_is_not_extracted: 'numberUnread',
    document_type_not_detected: 'typeUnknown',
    document_sides_mismatch: 'sidesMismatch',
    existing_document_validation_with_document_number: 'duplicate',
    reverify_document_mismatch: 'otherPerson',
    document_liveness_failed: 'notReal',
};

const OUTCOME_OF_CHECK: Readonly<Record<ForensicPipelineKey, ScanOutcome>> = {
    screenReplay: 'screen',
    printedCopy: 'copy',
    portraitSubstitution: 'face',
    digitalManipulation: 'edited',
};

export interface ScanSeal {
    key: 'document' | 'real' | 'barcode' | 'mrz' | 'registry';
    ok: boolean;
}

export interface ScanEvidence {
    scan: DocumentValidation;
    liveness: DocumentLivenessResult | null;
    registry: SmartCheckResult | null;
    /** The photo is stored and it opened. */
    hasPhoto: boolean;
    /** The scan has a check, but its result couldn't be loaded. */
    checkUnloaded?: boolean;
}

export const classificationOf = (scan: DocumentValidation): DocumentClassification | null =>
    (scan.OCRExtraction as { documentClassification?: DocumentClassification } | undefined)?.documentClassification ??
    null;

export const barcodeOf = (scan: DocumentValidation): CedulaBarcodeValidation | null =>
    (scan.OCRExtraction as { barcodeValidation?: CedulaBarcodeValidation } | undefined)?.barcodeValidation ?? null;

/** The front compared with the machine-readable lines of the back, on the IDs that carry them. */
export const mrzOf = (scan: DocumentValidation): MrzValidation | null => {
    const validation = (scan.OCRExtraction as { mrzValidation?: MrzValidation } | undefined)?.mrzValidation;
    return validation && typeof validation === 'object' ? validation : null;
};

/** Scans made before the server kept every back photo: the back was read, and only the front is saved. */
export const isBackNotSaved = (scan: DocumentValidation): boolean =>
    Boolean(scan.url) && !scan.backUrl && !isPurged(scan.retention) && Boolean(mrzOf(scan) || barcodeOf(scan));

/** A classifier that could not run answers "no match" with confidence 0. That says nothing. */
const isOtherDocument = (scan: DocumentValidation): boolean => {
    const found = classificationOf(scan);
    return !!found && found.isMatch === false && Number(found.confidence) > 0;
};

const otherDocumentOutcome = (scan: DocumentValidation): ScanOutcome => {
    const type = classificationOf(scan)?.detectedDocumentType?.trim().toUpperCase();
    return !type || type === 'UNKNOWN' || type === 'NONE' ? 'notChosen' : 'otherDocument';
};

const fakeOutcome = (liveness: DocumentLivenessResult): ScanOutcome => {
    const found = buildForensicPipelines(liveness).filter((check) => check.enabled && !check.passed);
    return found.length === 1 ? OUTCOME_OF_CHECK[found[0].key] : 'notReal';
};

const reasonOf = (scan: DocumentValidation): string => (scan.failedReason ?? '').trim().replace(/^\d{3}:/, '');

export const outcomeOf = ({ scan, liveness, registry, hasPhoto, checkUnloaded }: ScanEvidence): ScanOutcome => {
    const status = (scan.status ?? '').toUpperCase();
    const reason = reasonOf(scan);

    if (status === 'FAILED') {
        if (reason === 'document_type_mismatch') return otherDocumentOutcome(scan);
        const known = OUTCOME_OF_REASON[reason];
        if (known && known !== 'notReal') return known;
        if (liveness && liveness.isLive === false) return fakeOutcome(liveness);
        if (known) return known;
        if (isOtherDocument(scan)) return otherDocumentOutcome(scan);
        return fieldsOf(scan, 'en').length ? 'rejected' : 'failed';
    }
    if (isPurged(scan.retention) && !fieldsOf(scan, 'en').length) return 'erased';
    if (liveness && liveness.isLive === false) return fakeOutcome(liveness);
    if (isOtherDocument(scan)) return otherDocumentOutcome(scan);
    if (barcodeOf(scan)?.verdict === 'mismatch') return 'barcodeMismatch';
    if (mrzOf(scan)?.verdict === 'mismatch') return 'mrzMismatch';
    if (status === 'NEEDS_MANUAL_VERIFICATION') return 'review';
    if (status === 'EXPIRED') return 'expired';
    if (status === 'NOT_FOUND') return 'notFound';
    if (!liveness && checkUnloaded) return 'checkUnloaded';
    if (!liveness) return hasPhoto ? 'unchecked' : 'uncheckable';
    return sealsOf({ scan, liveness, registry, hasPhoto }).every((seal) => seal.ok) ? 'passed' : 'almost';
};

/** One seal for each check that ran, plus the real document, which is always worth checking. */
export const sealsOf = ({ scan, liveness, registry }: ScanEvidence): ScanSeal[] => {
    const seals: ScanSeal[] = [
        { key: 'document', ok: !isOtherDocument(scan) && reasonOf(scan) !== 'document_sides_mismatch' },
        { key: 'real', ok: liveness?.isLive === true },
    ];
    const barcode = barcodeOf(scan);
    if (barcode?.verdict) seals.push({ key: 'barcode', ok: barcode.verdict === 'confirmed' });
    const mrz = mrzVerdictOf(mrzOf(scan));
    if (mrz) seals.push({ key: 'mrz', ok: mrz === 'confirmed' });
    if (registry && registry.status !== 'skipped') seals.push({ key: 'registry', ok: registry.status === 'completed' });
    return seals;
};

/** Companies' papers have no card in them, so the page speaks of the original and not of the card. */
const PAPERS = new Set(['tax_document', 'business_document', 'bank_document', 'proof_of_address']);

export const isPaper = (scan: DocumentValidation): boolean => PAPERS.has((scan.documentCategory ?? '').toLowerCase());

export interface ScanField {
    key: string;
    /** Translation under `scanResult.field`, when the field is one we know. */
    labelKey: string | null;
    label: string;
    value: string;
    /** What the barcode says, when it isn't the same. */
    barcode: string | null;
    /** The name the template gives it. */
    source: string;
}

/** Field names come from each template, in English or in Spanish: "Full Name", "fullName", "nombres". */
const KNOWN_FIELDS: ReadonlyArray<readonly [labelKey: string, names: readonly string[]]> = [
    ['name', ['fullname', 'completename', 'nombrecompleto']],
    ['firstName', ['firstname', 'firstnames', 'nombres', 'givennames', 'givenname']],
    ['lastName', ['lastname', 'lastnames', 'apellidos', 'surname', 'surnames']],
    ['number', ['documentnumber', 'numerodedocumento', 'idnumber']],
    ['born', ['dateofbirth', 'birthdate', 'fechadenacimiento']],
    ['birthplace', ['placeofbirth', 'birthplace', 'lugardenacimiento']],
    ['gender', ['gender', 'sex', 'sexo']],
    ['blood', ['bloodtype', 'rh', 'gruposanguineo']],
    ['nationality', ['nationality', 'nacionalidad']],
    ['issued', ['issuedate', 'dateofissue', 'expeditiondate', 'fechadeexpedicion']],
    ['expires', ['expirationdate', 'expirydate', 'dateofexpiry', 'fechadevencimiento']],
    ['address', ['address', 'direccion']],
    ['plate', ['vehicleplate', 'plate', 'placa']],
    ['license', ['licensecategory', 'categoria']],
];

/** Not data of the document: the type is on the page already, the rest is about the reading. */
const HIDDEN_FIELDS = new Set([
    'documentclassification',
    'barcodevalidation',
    'mrzvalidation',
    'documenttype',
    'category',
    'description',
]);

const BARCODE_FIELDS: Readonly<Record<string, string>> = {
    documentNumber: 'number',
    dateOfBirth: 'born',
    gender: 'gender',
    bloodType: 'blood',
};

const plain = (name: string): string =>
    name
        .normalize('NFD')
        .replace(/[^a-zA-Z]/g, '')
        .toLowerCase();

const humanName = (key: string): string => {
    const words = key
        .replace(/([a-z\d])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
};

/** Dates are written as the reader's language writes them. Everything else stays as it was read. */
const readable = (value: unknown, lang: string): string => {
    if (value === null || value === undefined) return '';
    if (Array.isArray(value)) return value.map((item) => readable(item, lang)).filter(Boolean).join(', ');
    if (typeof value === 'object') {
        return Object.entries(value as Record<string, unknown>)
            .map(([key, item]) => [humanName(key), readable(item, lang)])
            .filter(([, text]) => text)
            .map(([name, text]) => `${name}: ${text}`)
            .join(', ');
    }
    const text = String(value).trim();
    if (text.startsWith('data:')) return '';
    if (/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(text)) {
        const date = DateTime.fromISO(text.slice(0, 10));
        if (date.isValid) return date.setLocale(lang).toLocaleString(DateTime.DATE_MED);
    }
    return text;
};

/** A demo project saves "123|9CQNUQA4", so that the same ID can sign up again. Only "123" is on the document. */
export const cleanNumber = (value: unknown): string => String(value ?? '').split('|')[0].trim();

const labelKeyOf = (key: string): string | null => KNOWN_FIELDS.find(([, names]) => names.includes(plain(key)))?.[0] ?? null;

const readField = (key: string, raw: unknown, lang: string): string =>
    labelKeyOf(key) === 'number' ? cleanNumber(readable(raw, lang)) : readable(raw, lang);

export const fieldsOf = (scan: DocumentValidation, lang: string): ScanField[] => {
    const found = new Map<string, ScanField>();
    for (const [key, raw] of Object.entries(scan.OCRExtraction ?? {})) {
        const name = plain(key);
        if (key.startsWith('_') || HIDDEN_FIELDS.has(name)) continue;
        const value = readField(key, raw, lang);
        if (!value) continue;
        const labelKey = labelKeyOf(key);
        const id = labelKey ?? key;
        if (!found.has(id)) found.set(id, { key: id, labelKey, label: humanName(key), value, barcode: null, source: key });
    }

    const first = found.get('firstName');
    const last = found.get('lastName');
    if (!found.has('name') && first && last) {
        found.set('name', { ...first, key: 'name', labelKey: 'name', value: `${first.value} ${last.value}` });
    }
    if (found.has('name')) {
        found.delete('firstName');
        found.delete('lastName');
    }

    const validation = barcodeOf(scan);
    for (const disagreement of validation?.verdict === 'mismatch' ? (validation.disagreements ?? []) : []) {
        const field = found.get(BARCODE_FIELDS[disagreement] ?? 'name');
        const barcode = validation?.barcode as Record<string, unknown> | null | undefined;
        const says = readable(barcode?.[BARCODE_FIELDS[disagreement] ? disagreement : 'fullName'], lang);
        if (field && says) field.barcode = says;
    }

    const place = (field: ScanField): number => {
        const index = KNOWN_FIELDS.findIndex(([labelKey]) => labelKey === field.labelKey);
        return index < 0 ? KNOWN_FIELDS.length : index;
    };
    return [...found.values()].sort((left, right) => place(left) - place(right));
};

/** Fields the document should have that came back empty, or that the template asks for and nobody read. */
export const unreadFieldsOf = (scan: DocumentValidation, lang: string): ScanField[] => {
    const read = fieldsOf(scan, lang);
    const seen = new Set(read.flatMap(({ key, source }) => [key, source]));
    if (seen.has('name')) ['firstName', 'lastName'].forEach((part) => seen.add(part));

    const extraction = (scan.OCRExtraction ?? {}) as Record<string, unknown>;
    const { front, back } = scan.fieldMapping ?? {};
    const unread: ScanField[] = [];
    for (const key of new Set([...Object.keys(extraction), ...Object.keys(front ?? {}), ...Object.keys(back ?? {})])) {
        const name = plain(key);
        if (key.startsWith('_') || HIDDEN_FIELDS.has(name) || readField(key, extraction[key], lang)) continue;
        // A picture that was read has no text to show, and that isn't a field nobody read.
        if (typeof extraction[key] === 'string' && (extraction[key] as string).startsWith('data:')) continue;
        const labelKey = labelKeyOf(key);
        const id = labelKey ?? key;
        if (seen.has(id)) continue;
        seen.add(id);
        unread.push({ key: id, labelKey, label: humanName(key), value: '', barcode: null, source: key });
    }
    return unread;
};

export interface FieldGroup {
    side: 'front' | 'back' | 'other' | null;
    fields: ScanField[];
}

/** The data under the side it comes from, when the template tells the sides apart. */
export const fieldGroupsOf = (scan: DocumentValidation, fields: ScanField[]): FieldGroup[] => {
    const front = scan.fieldMapping?.front ?? {};
    const back = scan.fieldMapping?.back ?? {};
    if (!Object.keys(front).length || !Object.keys(back).length) return fields.length ? [{ side: null, fields }] : [];
    const sideOf = ({ source }: ScanField) => (source in front ? 'front' : source in back ? 'back' : 'other');
    return (['front', 'back', 'other'] as const)
        .map((side) => ({ side, fields: fields.filter((field) => sideOf(field) === side) }))
        .filter((group) => group.fields.length);
};

/** Document types of the reports, for the ones a scan names in another way. A license has the ID's number. */
const REPORT_TYPES: Readonly<Record<string, string>> = { DRCC: 'CC', DRCC_FULL: 'CC', RUT_CO: 'NIT' };
/** The number of a vehicle's ownership card is the card's, not the owner's. */
const NOT_A_PERSON = new Set(['TLCC_FULL']);

export interface ReportSubject {
    kind: 'citizen' | 'company';
    documentType: string;
    documentNumber: string;
    fullName: string;
}

/** Whom a report on this document would be about. Papers that aren't of a person or a company give none. */
export const reportSubjectOf = (scan: DocumentValidation): ReportSubject | null => {
    const fields = fieldsOf(scan, 'en');
    const number = cleanNumber(scan.documentNumber) || fields.find((field) => field.labelKey === 'number')?.value;
    if (!number) return null;
    const documentType = REPORT_TYPES[scan.documentType] ?? scan.documentType;
    const company = (scan.documentCategory ?? '').toLowerCase() === 'tax_document';
    if ((isPaper(scan) && !company) || NOT_A_PERSON.has(documentType)) return null;
    return {
        kind: company ? 'company' : 'citizen',
        documentType,
        documentNumber: number,
        fullName: fields.find((field) => field.labelKey === 'name')?.value ?? '',
    };
};
