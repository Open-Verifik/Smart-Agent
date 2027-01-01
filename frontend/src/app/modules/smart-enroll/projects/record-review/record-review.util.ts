import {
    buildManualVerificationReasons,
    governmentNameResponse,
    manualNameReviewDecision,
    normalizeUnitScore,
    resolveBackgroundCheck,
    resolveCaptureState,
    resolveCompareStatus,
    resolveNameState,
    resolveOtpStepState,
    scoreToPercent,
    type ManualVerificationReason,
    type StepState,
} from '../app-registration-record.utils';
import type { AppRegistrationDetail } from '../smart-enroll-projects.types';

/** What the reviewer has to look at. It decides which pictures and fields the page shows. */
export type ReviewTopic = 'names' | 'face' | 'liveness' | 'document' | 'background' | 'unknown';

export type ReviewReasonId =
    | 'listHit'
    | 'backgroundRecordsFound'
    | 'livenessFailed'
    | 'faceCompareFailed'
    | 'typedNameMismatch'
    | 'namesMismatch'
    | 'compareNoDocumentFace'
    | 'compareNotRun'
    | 'documentUnverified'
    | 'documentCategoryUnknown'
    | 'validationTimeout'
    | 'generic'
    | 'documentCopy'
    | 'backgroundIncomplete'
    | 'backgroundNotRun'
    | 'numberDiffers'
    | 'birthDiffers'
    | 'nameDiffers'
    | 'manualReviewRequested'
    | 'staleThreshold'
    | 'notRecorded';

export interface ReviewReason {
    id: ReviewReasonId;
    params?: Record<string, unknown>;
}

export interface ReviewWord {
    text: string;
    differs: boolean;
}

export interface ReviewRow {
    key: 'name' | 'documentNumber' | 'dateOfBirth';
    typed: ReviewWord[];
    read: ReviewWord[];
    /** `unsure` when a date could not be understood, so nothing is marked. */
    state: 'same' | 'differs' | 'notAsked' | 'notRead' | 'unsure';
}

export interface ReviewSeal {
    key: 'email' | 'phone' | 'document' | 'face' | 'name' | 'background';
    ok: boolean;
}

export interface RecordReview {
    main: ReviewReason;
    topic: ReviewTopic;
    others: ReviewReason[];
    /** The server didn't save why it stopped, so what the page found may not be all. */
    noReason: boolean;
    rows: ReviewRow[];
    showRows: boolean;
    seals: ReviewSeal[];
    /** The one open point is the only one: every other seal is in place. */
    onlyOne: boolean;
    /** Name the official registry answered with, marked against the name on the ID. */
    registryName: ReviewWord[] | null;
    facePercent: number | null;
}

/** What a reviewer decided about a sign-up that was waiting. */
export interface ReviewOutcome {
    approved: boolean;
    /** Empty when the record doesn't say who it was. */
    who: string;
    when: string;
    note: string;
}

const DECIDED_STATUSES = ['COMPLETED', 'COMPLETED_WITHOUT_KYC', 'FAILED'];

export const isDecidedStatus = (status: string | null | undefined): boolean =>
    DECIDED_STATUSES.includes((status ?? '').toUpperCase());

/** The reasons from the one that weighs most to the one that weighs least. */
const TOPIC_BY_REASON: Record<ReviewReasonId, ReviewTopic> = {
    listHit: 'background',
    backgroundRecordsFound: 'background',
    livenessFailed: 'liveness',
    faceCompareFailed: 'face',
    typedNameMismatch: 'names',
    namesMismatch: 'names',
    compareNoDocumentFace: 'face',
    compareNotRun: 'face',
    documentUnverified: 'document',
    documentCategoryUnknown: 'document',
    validationTimeout: 'document',
    generic: 'document',
    documentCopy: 'document',
    backgroundIncomplete: 'background',
    backgroundNotRun: 'background',
    numberDiffers: 'names',
    birthDiffers: 'names',
    nameDiffers: 'names',
    manualReviewRequested: 'unknown',
    staleThreshold: 'face',
    notRecorded: 'unknown',
};

const REASON_ORDER = Object.keys(TOPIC_BY_REASON) as ReviewReasonId[];

/** `nameDiffers` repeats these, so it is only told when none of them is there. */
const NAME_REASONS: ReviewReasonId[] = ['typedNameMismatch', 'namesMismatch'];

const plain = (value: string): string =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

const letters = (value: string): string => plain(value).replace(/[^\p{L}\p{N}]/gu, '');

const words = (value: string): string[] => value.trim().split(/[\s,]+/).filter(Boolean);

/** Marks the words of `value` that `other` doesn't have, in any order and without accents. */
export const markWords = (value: string, other: string): ReviewWord[] => {
    const left = words(other).map(letters);

    return words(value).map((text) => {
        const at = left.indexOf(letters(text));
        if (at >= 0) left.splice(at, 1);
        return { text, differs: at < 0 };
    });
};

const MONTHS: Record<string, number> = {
    jan: 1, ene: 1, feb: 2, mar: 3, apr: 4, abr: 4, may: 5, mai: 5, jun: 6, jul: 7,
    aug: 8, ago: 8, sep: 9, set: 9, oct: 10, out: 10, nov: 11, dec: 12, dic: 12, dez: 12,
};

const isoDate = (year: number, month: number, day: number): string | null => {
    if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) return null;
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
};

/** Every date the text could mean: `03/04/1990` is two of them, because IDs and forms write it both ways. */
export const possibleDates = (value: string): string[] => {
    const text = plain(value).replace(/t\d{2}:.*$/, '');
    const parts = text.match(/\d+|\p{L}+/gu) ?? [];
    const numbers = parts.filter((part) => /^\d+$/.test(part)).map(Number);
    const month = parts.map((part) => MONTHS[part.slice(0, 3)]).find(Boolean);
    let found: (string | null)[] = [];

    if (month && numbers.length === 2) {
        const [a, b] = numbers;
        found = [a > 31 ? isoDate(a, month, b) : isoDate(b, month, a)];
    } else if (!month && numbers.length === 3) {
        const [a, b, c] = numbers;
        found = a > 31 ? [isoDate(a, b, c)] : [isoDate(c, b, a), isoDate(c, a, b)];
    }

    return [...new Set(found.filter((date) => date !== null))];
};

const asRecord = (value: unknown): Record<string, unknown> =>
    value && typeof value === 'object' ? (value as Record<string, unknown>) : {};

/** Reads a field whatever way it was saved: `documentNumber` and `Document Number` are the same one. */
const readField = (holder: unknown, names: string[]): string => {
    const entries = Object.entries(asRecord(holder)).map(([key, value]) => [letters(key), value] as const);

    for (const name of names) {
        const value = entries.find(([key]) => key === name)?.[1];
        if (typeof value === 'string' && value.trim()) return value.trim();
        if (typeof value === 'number') return String(value);
    }
    return '';
};

const readName = (holder: unknown): string =>
    readField(holder, ['fullname', 'name']) ||
    [
        readField(holder, ['firstname', 'firstnames', 'nombres', 'givenname', 'givennames']),
        readField(holder, ['lastname', 'lastnames', 'apellidos', 'surname', 'surnames', 'familyname']),
    ]
        .filter(Boolean)
        .join(' ');

const NUMBER_FIELDS = ['documentnumber', 'idnumber', 'cedula'];
const BIRTH_FIELDS = ['dateofbirth', 'birthdate', 'dob', 'fechanacimiento', 'fechadenacimiento'];

const whole = (text: string, differs: boolean): ReviewWord[] => (text ? [{ text, differs }] : []);

const buildRow = (
    key: ReviewRow['key'],
    typed: string,
    read: string,
    compare: () => Pick<ReviewRow, 'typed' | 'read' | 'state'>
): ReviewRow | null => {
    if (!typed && !read) return null;
    if (!typed) return { key, typed: [], read: whole(read, false), state: 'notAsked' };
    if (!read) return { key, typed: whole(typed, false), read: [], state: 'notRead' };
    return { key, ...compare() };
};

export const buildReviewRows = (
    record: AppRegistrationDetail,
    formatDate: (iso: string) => string = (iso) => iso
): ReviewRow[] => {
    const form = record.informationValidation;
    const document = asRecord(record.documentValidation);
    const ocr = document['OCRExtraction'];

    const typedName = readName(form);
    const readNameValue = readName(ocr);
    const typedNumber = readField(form, NUMBER_FIELDS);
    const readNumber = readField(ocr, NUMBER_FIELDS) || readField(document, NUMBER_FIELDS);
    const typedBirth = readField(form, BIRTH_FIELDS);
    const readBirth = readField(ocr, BIRTH_FIELDS);

    const showDate = (value: string): string => {
        const dates = possibleDates(value);
        return dates.length === 1 ? formatDate(dates[0]) : value;
    };

    const rows = [
        buildRow('name', typedName, readNameValue, () => {
            const typed = markWords(typedName, readNameValue);
            const read = markWords(readNameValue, typedName);
            const differs = [...typed, ...read].some((word) => word.differs);
            return { typed, read, state: differs ? 'differs' : 'same' };
        }),
        buildRow('documentNumber', typedNumber, readNumber, () => {
            const differs = letters(typedNumber) !== letters(readNumber);
            return {
                typed: whole(typedNumber, differs),
                read: whole(readNumber, differs),
                state: differs ? 'differs' : 'same',
            };
        }),
        buildRow('dateOfBirth', showDate(typedBirth), showDate(readBirth), () => {
            const typed = possibleDates(typedBirth);
            const read = possibleDates(readBirth);
            const known = typed.length > 0 && read.length > 0;
            const differs = known && !typed.some((date) => read.includes(date));
            return {
                typed: whole(showDate(typedBirth), differs),
                read: whole(showDate(readBirth), differs),
                state: !known ? 'unsure' : differs ? 'differs' : 'same',
            };
        }),
    ];

    return rows.filter((row) => row !== null);
};

/**
 * The names check as the record page and the records list tell it. Without an answer from the
 * registry, a sign-up that was stopped still shows whether the typed name is the one on the ID.
 */
export const resolveNameCheckState = (record: AppRegistrationDetail | null): StepState => {
    const state = resolveNameState(record);
    const status = (record?.status ?? '').toUpperCase();
    if (!record || state !== 'pending' || !['NEEDS_MANUAL_VERIFICATION', 'FAILED'].includes(status)) return state;

    const typedName = buildReviewRows(record).find((row) => row.key === 'name')?.state;
    if (status === 'FAILED') return typedName === 'differs' ? 'warn' : 'pending';
    return typedName === 'same' ? 'ok' : 'warn';
};

const isDocumentCopy = (record: AppRegistrationDetail): boolean =>
    (record.documentValidation as { documentLiveness?: { isLive?: boolean } } | null)?.documentLiveness?.isLive ===
    false;

/** The ID check: read well, but a photo of a screen or a copy still needs a look. */
export const resolveDocumentState = (record: AppRegistrationDetail): StepState => {
    const state = resolveCaptureState(record.documentValidation, record.failedDocumentValidations);
    return state === 'ok' && isDocumentCopy(record) ? 'warn' : state;
};

const collectReasons = (record: AppRegistrationDetail, rows: ReviewRow[]): ReviewReason[] => {
    const saved = buildManualVerificationReasons(record).map(
        ({ key, params }: ManualVerificationReason): ReviewReason => ({
            id: key.split('.').pop() as ReviewReasonId,
            // Its only detail is the raw status, which the sentence already says in words.
            ...(params && !key.endsWith('documentUnverified') ? { params } : {}),
        })
    );
    const differs = (key: ReviewRow['key']) => rows.find((row) => row.key === key)?.state === 'differs';
    const seen: ReviewReason[] = [];

    if (isDocumentCopy(record)) seen.push({ id: 'documentCopy' });
    if (differs('documentNumber')) seen.push({ id: 'numberDiffers' });
    if (differs('dateOfBirth')) seen.push({ id: 'birthDiffers' });
    if (
        differs('name') &&
        manualNameReviewDecision(record) !== 'match' &&
        !saved.some(({ id }) => NAME_REASONS.includes(id))
    ) {
        seen.push({ id: 'nameDiffers' });
    }

    const rank = (reason: ReviewReason) => {
        const at = REASON_ORDER.indexOf(reason.id);
        return at < 0 ? REASON_ORDER.length : at;
    };

    return [...saved, ...seen].sort((a, b) => rank(a) - rank(b));
};

const buildSeals = (record: AppRegistrationDetail, reasons: ReviewReason[], rows: ReviewRow[]): ReviewSeal[] => {
    const topics = new Set(reasons.map(({ id }) => TOPIC_BY_REASON[id]));
    const seals: ReviewSeal[] = [];

    // A value the flow collects without checking it has no seal to earn.
    for (const channel of ['email', 'phone'] as const) {
        const state = resolveOtpStepState(record, channel);
        if (state === 'ok' || state === 'warn' || state === 'error') seals.push({ key: channel, ok: state === 'ok' });
    }

    const document = resolveCaptureState(record.documentValidation, record.failedDocumentValidations);
    if (document !== 'pending') seals.push({ key: 'document', ok: document === 'ok' && !topics.has('document') });

    const selfie = resolveCaptureState(record.biometricValidation, record.failedBiometricValidations);
    if (selfie !== 'pending') {
        const compare = resolveCompareStatus(record);
        const ok =
            selfie === 'ok' &&
            (compare === 'passed' || compare === 'notApplicable') &&
            !topics.has('face') &&
            !topics.has('liveness');
        seals.push({ key: 'face', ok });
    }

    const nameRow = rows.find((row) => row.key === 'name');
    const nameState = resolveNameState(record);
    if (topics.has('names') || nameState === 'error' || nameState === 'warn') seals.push({ key: 'name', ok: false });
    else if (nameState === 'ok' || nameRow?.state === 'same') seals.push({ key: 'name', ok: true });

    if (topics.has('background')) seals.push({ key: 'background', ok: false });
    else if (resolveBackgroundCheck(record).state === 'clean') seals.push({ key: 'background', ok: true });

    return seals;
};

const facePercent = (record: AppRegistrationDetail): number | null => {
    if (resolveCompareStatus(record) !== 'passed') return null;
    const score = (record.compareFaceVerification as { result?: { score?: number } } | null)?.result?.score;
    return scoreToPercent(normalizeUnitScore(score));
};

/**
 * Everything the review page says about a sign-up that waits for a person, or did until a reviewer
 * decided: the reasons only exist for a waiting one, so a decided one is read as it was then.
 */
export const buildRecordReview = (
    source: AppRegistrationDetail,
    formatDate?: (iso: string) => string
): RecordReview => {
    const record: AppRegistrationDetail = { ...source, status: 'NEEDS_MANUAL_VERIFICATION' };
    const rows = buildReviewRows(record, formatDate);
    const reasons = collectReasons(record, rows);
    const [main, ...rest] = reasons;
    const noReason = reasons.some(({ id }) => id === 'notRecorded');
    const others = rest.filter(({ id }) => id !== 'notRecorded');
    const topic = TOPIC_BY_REASON[main.id] ?? 'unknown';
    const seals = buildSeals(record, reasons, rows);
    const nameRow = rows.find((row) => row.key === 'name');
    const nameOnDocument = nameRow?.read.map((word) => word.text).join(' ') ?? '';
    const registry = main.id === 'namesMismatch' ? governmentNameResponse(record) : null;
    const registryName =
        registry?.fullName || [registry?.firstName, registry?.lastName].filter(Boolean).join(' ') || '';

    return {
        main,
        topic,
        others,
        noReason,
        rows,
        showRows:
            rows.length > 0 &&
            (['names', 'document', 'unknown', 'background'].includes(topic) ||
                rows.some((row) => row.state === 'differs')),
        seals,
        onlyOne:
            !noReason &&
            others.length === 0 &&
            seals.length > 1 &&
            seals.filter((seal) => !seal.ok).length === 1,
        registryName: registryName ? markWords(registryName, nameOnDocument) : null,
        facePercent: facePercent(record),
    };
};
