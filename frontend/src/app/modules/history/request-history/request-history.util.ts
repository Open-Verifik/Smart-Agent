import { DateTime } from 'luxon';
import type { ApiRequest } from '../history.service';
import { isHistoryRequestNotCharged } from '../history-charge.util';

export type RequestStatus = 'failed' | 'pending' | 'success';
export type Period =
    | 'all'
    | 'custom'
    | 'last_30'
    | 'last_7'
    | 'last_month'
    | 'this_month'
    | 'today';
export type FailureReason =
    | 'access'
    | 'credits'
    | 'input'
    | 'noAnswer'
    | 'notFound'
    | 'other'
    | 'ours'
    | 'photo'
    | 'tooMany'
    | 'unavailable';

export const PERIODS: Period[] = [
    'today',
    'last_7',
    'last_30',
    'this_month',
    'last_month',
    'all',
    'custom',
];

/** These are billed in Sandbox mode too. Every other Sandbox answer is a free example. */
const BILLED_EXAMPLES = new Set(['ocr_scan_studio', 'ocr_scan_pro', 'ocr_scan_gpt']);

/**
 * What a request is about, most telling first. A plate comes before the document of its owner.
 * The server searches the same inputs.
 */
const SUBJECT_KEYS = [
    'plate',
    'placa',
    'vin',
    'documentNumber',
    'licenseNumber',
    'citizenIdentifier',
    'checkId',
    'cedula',
    'cpf',
    'cnpj',
    'rut',
    'ruc',
    'nit',
    'dni',
    'rfc',
    'curp',
    'business',
    'businessName',
    'companyName',
    'entityName',
    'partyName',
    'fullName',
    'name',
    'folio',
    'serial',
    'serialNumber',
    'policyNumber',
    'permitNumber',
    'numeroComparendo',
    'registrationNumber',
    'companyNumber',
    'vatNumber',
    'processNumber',
    'phone',
    'email',
];
const PHOTO_KEYS = ['image', 'images', 'frontImage', 'selfie', 'probe', 'faceBase64'];
/** Settings of a request: what somebody chose, not what they asked about. */
const SETTING =
    /^(force|audit|os|lang|token|password|collections?)$|^(min|max|liveness|compare)_|_(id|mode|score)$|calibration|tolerance|^(include|validate|ignore|save|require|cross)[a-z]/i;
const INTERNAL = /^_|^(client|sandbox|signature|createdAt|updatedAt|id)$|(url|base64)$/i;

/** Texts of the page for the inputs and answers most people see. */
const FIELD_TEXTS: Record<string, string> = {
    documentnumber: 'documentNumber',
    cedula: 'documentNumber',
    documenttype: 'documentType',
    plate: 'plate',
    placa: 'plate',
    vin: 'vin',
    licensenumber: 'licenseNumber',
    fullname: 'fullName',
    name: 'name',
    firstname: 'firstName',
    lastname: 'lastName',
    business: 'businessName',
    businessname: 'businessName',
    companyname: 'businessName',
    dateofbirth: 'dateOfBirth',
    folio: 'folio',
    phone: 'phone',
    email: 'email',
    country: 'country',
    city: 'city',
    status: 'status',
};

export interface HistoryEntry {
    row: ApiRequest;
    status: RequestStatus;
    /** The same failure this many times in a row. */
    times: number;
}

export interface HistoryDay {
    /** 2026-12-30, in the time zone of the browser. */
    key: string;
    date: DateTime;
    entries: HistoryEntry[];
    requests: number;
}

/** One line of the panel. The page turns a kind into words. */
export type HistoryFact = { key: string } & (
    | { text: string }
    | { records: number }
    | { yes: boolean }
    | { photo: true }
);

const isText = (value: unknown): value is string | number =>
    (typeof value === 'string' && !!value.trim()) || typeof value === 'number';

const isObject = (value: unknown): value is Record<string, unknown> =>
    !!value && typeof value === 'object' && !Array.isArray(value);

const paramsOf = (row: ApiRequest): Record<string, unknown> =>
    isObject(row.params) ? row.params : {};

export const statusOf = (row: ApiRequest): RequestStatus => {
    if (row.historyStatus) return row.historyStatus;
    if (row.status === 'queue') return 'pending';
    if (row.status === 'ok' && !(row.statusCode >= 400)) return 'success';
    return 'failed';
};

export const isPhotoRequest = (row: ApiRequest): boolean =>
    PHOTO_KEYS.some((key) => !!paramsOf(row)[key]);

/** The plate, document or name that was asked about. Empty when there is none. */
export const subjectOf = (row: ApiRequest): string => {
    const params = paramsOf(row);
    const key = SUBJECT_KEYS.find((name) => isText(params[name]));
    return key ? String(params[key]).trim() : '';
};

/** Two letters: from the request, else from its address (/v2/co/cedula). */
export const countryOf = (row: ApiRequest): string => {
    if (/^[a-z]{2}$/i.test(row.country ?? '')) return row.country!.toUpperCase();
    return /^\/v\d+\/([a-z]{2})\//i.exec(row.endpoint ?? '')?.[1]?.toUpperCase() ?? '';
};

/** Why a request failed. The server saves a code or a sentence, never a text for people. */
export const reasonOf = (row: ApiRequest): FailureReason => {
    const said = `${row.exception?.code ?? ''} ${row.exception?.message ?? ''}`.toLowerCase();
    const code = Number(row.statusCode) || 0;
    if (/time[\s_-]?d?[\s_-]?out/.test(said) || code === 408 || code === 504) return 'noAnswer';
    if (code === 402 || /credits?\b/.test(said)) return 'credits';
    if (code === 429) return 'tooMany';
    if (/not_configured|unavailable|not_available|maintenance|source_down/.test(said))
        return 'unavailable';
    if (code === 502 || code === 503) return 'unavailable';
    if (/extract|mismatch|unreadable|blurry|no_face|face_not/.test(said)) return 'photo';
    if (code === 404 || /not[\s_]?found|no existe/.test(said)) return 'notFound';
    if (code === 401 || code === 403) return 'access';
    if (code >= 500) return 'ours';
    if (code === 400 || code === 412 || code === 422) return 'input';
    if (/missing|invalid|required|must be/.test(said)) return 'input';
    return 'other';
};

/** A simulated answer keeps the price of the service in its row, but it was free. */
export const isExample = (row: ApiRequest): boolean =>
    row.isSandbox === true && !BILLED_EXAMPLES.has(row.code) && !isHistoryRequestNotCharged(row);

export const isCharged = (row: ApiRequest): boolean =>
    !isExample(row) && !isHistoryRequestNotCharged(row) && Number(row.cost) > 0;

/** $0.30, $1,204.50, and $0.0125 where a price has more decimals. */
export const priceText = (value: unknown): string =>
    `$${(Number(value) || 0).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    })}`;

/** Sums don't need the tenths of a cent that some prices have. */
export const sumText = (value: unknown): string =>
    priceText(Math.round((Number(value) || 0) * 100) / 100);

/** Newest first, by day, with the same failure in a row as one entry. */
export const groupByDay = (rows: ApiRequest[], zone = 'local'): HistoryDay[] => {
    const days: HistoryDay[] = [];
    for (const row of rows) {
        const date = DateTime.fromISO(row.createdAt, { zone });
        const key = date.toISODate() ?? '';
        let day = days[days.length - 1];
        if (day?.key !== key) {
            day = { key, date, entries: [], requests: 0 };
            days.push(day);
        }
        day.requests += 1;
        const last = day.entries[day.entries.length - 1];
        if (last && isSameFailure(last.row, row)) last.times += 1;
        else day.entries.push({ row, status: statusOf(row), times: 1 });
    }
    return days;
};

const isSameFailure = (left: ApiRequest, right: ApiRequest): boolean =>
    statusOf(left) === 'failed' &&
    statusOf(right) === 'failed' &&
    left.code === right.code &&
    subjectOf(left) === subjectOf(right) &&
    reasonOf(left) === reasonOf(right) &&
    isCharged(left) === isCharged(right);

export const periodRange = (
    period: Period,
    custom: { from: string; to: string },
    now = DateTime.now()
): { start: DateTime; end: DateTime } | null => {
    const end = now.endOf('day');
    switch (period) {
        case 'today':
            return { start: now.startOf('day'), end };
        case 'last_7':
            return { start: now.minus({ days: 6 }).startOf('day'), end };
        case 'last_30':
            return { start: now.minus({ days: 29 }).startOf('day'), end };
        case 'this_month':
            return { start: now.startOf('month'), end };
        case 'last_month': {
            const start = now.minus({ months: 1 }).startOf('month');
            return { start, end: start.endOf('month') };
        }
        case 'custom': {
            const dates = [custom.from, custom.to].filter(Boolean).sort();
            if (!dates.length) return null;
            return {
                start: DateTime.fromISO(dates[0]).startOf('day'),
                end: DateTime.fromISO(dates[dates.length - 1]).endOf('day'),
            };
        }
        default:
            return null;
    }
};

export const fieldTextKey = (key: string): string | null =>
    FIELD_TEXTS[key.toLowerCase().replace(/[^a-z]/g, '')] ?? null;

/** "cylinderCapacity" and "cylinder_capacity" as "Cylinder capacity". */
export const readableKey = (key: string): string => {
    const words = key
        .replace(/_/g, ' ')
        .replace(/([a-z\d])([A-Z])/g, '$1 $2')
        .trim()
        .toLowerCase();
    return words.charAt(0).toUpperCase() + words.slice(1);
};

/** What was asked, without settings. "CC 1000123456" is one line. */
export const askedFacts = (row: ApiRequest): HistoryFact[] => {
    const params = { ...paramsOf(row) };
    const facts: HistoryFact[] = [];
    if (isText(params['documentNumber'])) {
        const type = isText(params['documentType']) ? `${params['documentType']} ` : '';
        facts.push({ key: 'document', text: `${type}${params['documentNumber']}` });
        delete params['documentNumber'];
        delete params['documentType'];
    }
    for (const [key, value] of Object.entries(params)) {
        if (isText(value) && !SETTING.test(key) && !INTERNAL.test(key) && !PHOTO_KEYS.includes(key))
            facts.push({ key, text: String(value) });
    }
    if (isPhotoRequest(row)) facts.push({ key: 'photo', photo: true });
    return facts;
};

const LONG_TEXT = 160;

const factOf = (key: string, value: unknown): HistoryFact | null => {
    if (typeof value === 'boolean') return { key, yes: value };
    if (Array.isArray(value)) return { key, records: value.length };
    if (isText(value) && String(value).length <= LONG_TEXT)
        return { key, text: String(value).trim() };
    return null;
};

/** The answer as lines: its own values first, then the ones one level below. */
export const answerFacts = (answer: unknown): HistoryFact[] => {
    if (Array.isArray(answer)) return [{ key: 'records', records: answer.length }];
    if (!isObject(answer)) return [];
    const body = isObject(answer['data']) ? answer['data'] : answer;
    const entries = Object.entries(body).filter(([key]) => !INTERNAL.test(key));
    const own = entries.map(([key, value]) => factOf(key, value));
    const below = entries.flatMap(([, value]) =>
        isObject(value)
            ? Object.entries(value)
                  .filter(([key]) => !INTERNAL.test(key))
                  .map(([key, inner]) => factOf(key, inner))
            : []
    );
    const facts = [...own, ...below].filter((fact): fact is HistoryFact => !!fact);
    // Texts say more than counts, and an empty list says the least.
    const weight = (fact: HistoryFact): number => ('records' in fact ? (fact.records ? 1 : 2) : 0);
    return facts
        .filter((fact, index) => facts.findIndex((other) => other.key === fact.key) === index)
        .sort((left, right) => weight(left) - weight(right));
};

const fold = (text: string): string => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const MAX_CODES = 60;

/** Services whose name has every word of the search. The server knows their codes, not their names. */
export const servicesNamed = (names: { code: string; name: string }[], query: string): string[] => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    if (!words.length || !words.some((word) => /\p{L}{3}|\p{Script=Han}/u.test(word))) return [];
    return names
        .filter(({ name }) => words.every((word) => fold(name).includes(word)))
        .map(({ code }) => code)
        .slice(0, MAX_CODES);
};
