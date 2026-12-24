import type { CedulaBarcodeValidation } from '../../projects/barcode-validation-panel.component';
import type { ScanResult } from '../../smart-scan/smart-scan.types';

/** What the page can say about the front and the back being one document. */
export type SidesVerdict = 'match' | 'mismatch' | 'unreadable' | 'unsupported';

export type DocumentField = { key: string; value: string };

const CEDULA_CODES = new Set(['CC', 'CO:1993_CC', 'CO:DIGITAL_CC']);

/** The fields shown first, in this order. Anything else the scan read follows. */
const FIELD_ORDER = [
    'fullName',
    'firstName',
    'lastName',
    'documentNumber',
    'dateOfBirth',
    'gender',
    'nationality',
    'country',
    'expirationDate',
    'issueDate',
    'bloodType',
];

const HIDDEN_FIELDS = new Set(['documentClassification', 'barcodeValidation', 'documentType', 'details', 'url', 'backUrl']);

const text = (value: unknown): string =>
    typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';

/** Whether a scan is a Colombian cédula, the document whose back carries a barcode we can compare. */
export const isColombianCedula = (scan: ScanResult | null): boolean => {
    if (!scan) return false;
    const ocr = scan.OCRExtraction ?? {};
    const types = [scan.documentType, ocr['documentType'], ocr.documentClassification?.detectedDocumentType]
        .map((value) => text(value).toUpperCase())
        .filter(Boolean);
    if (types.some((type) => CEDULA_CODES.has(type))) return true;

    const kind = [...types, text(ocr.documentClassification?.detectedDocumentName).toUpperCase()].join(' ');
    const place = [ocr['country'], ocr['nationality'], ocr['issuingCountry'], kind]
        .map((value) => text(value).toUpperCase())
        .join(' ');

    return /C[EÉ]DULA/.test(kind) && /\bCOL?\b|COLOMBIA/.test(place);
};

/** The front data the barcode is compared with. */
export const frontDataForBarcode = (
    scan: ScanResult | null
): { documentNumber?: string; firstName?: string; lastName?: string } => {
    const ocr = scan?.OCRExtraction ?? {};
    const front = {
        documentNumber: text(scan?.documentNumber) || text(ocr['documentNumber']),
        firstName: text(ocr['firstName']),
        lastName: text(ocr['lastName']),
    };

    return Object.fromEntries(Object.entries(front).filter(([, value]) => value));
};

/**
 * A barcode that confirms the front means one document. One that disagrees means two documents, or
 * an altered front. Anything else is not a verdict.
 */
export const sidesVerdict = (scan: ScanResult | null, barcode: CedulaBarcodeValidation | null): SidesVerdict => {
    if (!isColombianCedula(scan)) return 'unsupported';
    if (barcode?.verdict === 'confirmed') return 'match';
    if (barcode?.verdict === 'mismatch') return 'mismatch';

    return 'unreadable';
};

/** The data read from the document, as short lines of text. */
export const documentFields = (scan: ScanResult | null): DocumentField[] => {
    const ocr: Record<string, unknown> = { ...(scan?.OCRExtraction ?? {}) };
    if (!text(ocr['documentNumber']) && scan?.documentNumber) ocr['documentNumber'] = scan.documentNumber;
    const keys = [...FIELD_ORDER, ...Object.keys(ocr).filter((key) => !FIELD_ORDER.includes(key))];

    return keys
        .filter((key) => !HIDDEN_FIELDS.has(key))
        .map((key) => ({ key, value: text(ocr[key]) }))
        .filter((field) => field.value && field.value.length <= 80)
        .slice(0, 12);
};

/** "dateOfBirth" becomes "Date of birth", for fields that have no translation. */
export const fieldLabel = (key: string): string => {
    const words = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').toLowerCase();

    return words.charAt(0).toUpperCase() + words.slice(1);
};
