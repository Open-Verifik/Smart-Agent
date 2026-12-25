import type { HttpErrorResponse } from '@angular/common/http';
import { isInsufficientCreditsError } from 'app/core/utils/insufficient-credits.util';
import type { IdCheckAnswer, IdCheckPrice, IdCheckVerdict } from '../smart-report.service';

/** The four questions about the photo, in the order they are shown. */
export const ID_CHECK_QUESTIONS = ['screenReplay', 'printedCopy', 'portraitSubstitution', 'digitalManipulation'] as const;
export type IdCheckQuestion = (typeof ID_CHECK_QUESTIONS)[number];

export type IdCheckTone = 'clear' | 'review' | 'alert';

export type IdCheckError = 'credits' | 'photo' | 'unreadable' | 'tooMany' | 'waiting' | 'permission' | 'service';

const TONES: Record<IdCheckVerdict, IdCheckTone> = {
    matches: 'clear',
    not_authentic: 'alert',
    other_person: 'alert',
    other_name: 'review',
    expired: 'review',
    not_verified: 'review',
    not_compared: 'review',
};

export const idCheckTone = (verdict: IdCheckVerdict): IdCheckTone => TONES[verdict];

const normalizeNumber = (value: unknown): string =>
    String(value ?? '')
        .replace(/[^a-z0-9]/gi, '')
        .toUpperCase();

/** What the chosen questions cost, with the reading. The server charges the same way. */
export function idCheckCost(price: IdCheckPrice, questions: readonly string[]): number {
    return Number((price.readingCredits + price.creditsPerQuestion * questions.length).toFixed(5));
}

/**
 * The result for the number that is in the form now, which may have changed since the scan.
 * The report works it out again on the server, so this only has to agree with it.
 */
export function idCheckVerdict(answer: IdCheckAnswer, typedNumber: string): IdCheckVerdict | null {
    const { verdict, document, authenticity, comparison } = answer;
    const scanned = normalizeNumber(document.documentNumber);
    if (!verdict || !scanned || verdict === 'not_authentic') return verdict;
    const typed = normalizeNumber(typedNumber);
    if (typed && typed !== scanned) return 'other_person';
    if (comparison.name === 'mismatch') return 'other_name';
    if (document.isExpired) return 'expired';
    if (authenticity.result === 'unavailable') return 'not_verified';
    return typed ? 'matches' : 'not_compared';
}

export function idCheckError(error: unknown): IdCheckError {
    const { status, error: body } = (error ?? {}) as Partial<HttpErrorResponse>;
    const message = String(body?.message ?? '');
    if (status === 402 || isInsufficientCreditsError(body)) return 'credits';
    if (message.includes('id_check_in_progress')) return 'waiting';
    if (status === 429) return 'tooMany';
    if (status === 403) return 'permission';
    if (/image|photo|413/i.test(message) || status === 413) return 'photo';
    return 'service';
}

/** Without an answer the scan may still be running, so trying again must repeat the same request. */
export function mayStillBeRunning(error: unknown): boolean {
    const { status } = (error ?? {}) as Partial<HttpErrorResponse>;
    return !status || status === 504 || idCheckError(error) === 'waiting';
}

/** Form fields that hold a person's document. A company's number has no ID card behind it. */
const NUMBER_FIELD = /^(documentNumber|citizenDocumentNumber|curp|cpf|run|rut|dni|cedula|passport)$/i;
const TYPE_FIELD = /^(documentType|citizenDocumentType)$/;

export interface IdCheckFields {
    numberKey: string;
    typeKey: string | null;
    nameKey: string | null;
}

/** Which fields a scan fills in, or null when the report is not about a person's document. */
export function idCheckFields(fieldKeys: string[], entities: string[]): IdCheckFields | null {
    if (entities.length === 1 && entities[0] === 'company') return null;
    const numberKey = fieldKeys.find((key) => NUMBER_FIELD.test(key));
    if (!numberKey) return null;
    return {
        numberKey,
        typeKey: fieldKeys.find((key) => TYPE_FIELD.test(key)) ?? null,
        nameKey: fieldKeys.find((key) => key === 'fullName') ?? null,
    };
}

/** Values for the empty fields only: what the user typed is never replaced. */
export function idCheckFill(
    answer: IdCheckAnswer,
    fields: IdCheckFields,
    values: Record<string, string>,
    typeOptions?: string[]
): Record<string, string> {
    const { documentNumber, documentType, fullName } = answer.document;
    const type = documentType && typeOptions?.length ? typeOptions.find((option) => option.toUpperCase() === documentType) : documentType;
    const found: [string | null, string | null | undefined][] = [
        [fields.numberKey, normalizeNumber(documentNumber)],
        [fields.typeKey, type],
        [fields.nameKey, fullName],
    ];
    return Object.fromEntries(found.filter((entry): entry is [string, string] => Boolean(entry[0] && entry[1] && !values[entry[0]]?.trim())));
}
