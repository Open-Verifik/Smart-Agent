/**
 * Shared date wire-format helpers for Postman param pickers.
 * HTML date inputs always use yyyy-MM-dd; endpoints declare their wire format via `dateFormat`.
 */

const normalizeFormat = (format: string): string => format.replace(/\s+/g, '').toLowerCase();

export interface CalendarDateParts {
    y: number;
    mo: number;
    d: number;
}

const isValidCalendarDate = (y: number, mo: number, d: number): boolean => {
    if (y < 1800 || y > 2200 || mo < 1 || mo > 12 || d < 1 || d > 31) return false;
    const dt = new Date(y, mo - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
};

const parseIsoPickerValue = (value: string): { y: string; mo: string; d: string } | null => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!m) return null;
    const y = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const d = parseInt(m[3], 10);
    if (!isValidCalendarDate(y, mo, d)) return null;
    return { y: m[1], mo: m[2], d: m[3] };
};

const parseDdMmYyyyWireValue = (value: string): { y: string; mo: string; d: string } | null => {
    const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
    if (!m) return null;
    const d = parseInt(m[1], 10);
    const mo = parseInt(m[2], 10);
    const y = parseInt(m[3], 10);
    if (!isValidCalendarDate(y, mo, d)) return null;
    return {
        d: m[1].padStart(2, '0'),
        mo: m[2].padStart(2, '0'),
        y: m[3],
    };
};

export const isPostmanDateParam = (param: { dateFormat?: string | null }): boolean =>
    !!param.dateFormat?.trim();

/** Returns today's local calendar date as yyyy-MM-dd for `<input type="date" max="...">`. */
export const todayLocalIsoDate = (now: Date = new Date()): string => {
    const y = String(now.getFullYear()).padStart(4, '0');
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${mo}-${d}`;
};

const FUTURE_ALLOWED_FIELD_HINTS = ['expir', 'vencim'];
const FUTURE_DISALLOWED_FIELDS = new Set([
    'date',
    'fecha',
    'expeditiondate',
    'expedition_date',
    'fechaexpedicion',
    'fecha_expedicion',
    'dateofbirth',
    'date_of_birth',
    'birthdate',
    'birth_date',
    'fechanacimiento',
    'fecha_nacimiento',
]);

/**
 * Expedition and birth dates cannot be in the future, whereas document expiration dates can.
 */
export const isPostmanFutureDateRestricted = (param: {
    key?: string | null;
    field?: string | null;
    maxDate?: string | null;
    allowFutureDate?: boolean;
}): boolean => {
    if (param.allowFutureDate === true) return false;
    if (param.maxDate === 'today') return true;
    const normalizedKey = String(param.key ?? param.field ?? '').trim().toLowerCase();
    if (!normalizedKey) return false;
    if (FUTURE_ALLOWED_FIELD_HINTS.some((hint) => normalizedKey.includes(hint))) {
        return false;
    }
    return FUTURE_DISALLOWED_FIELDS.has(normalizedKey);
};

/** Parses a wire date value according to the declared format, returning null on invalid calendar dates. */
export const parsePostmanWireDate = (raw: unknown, format: string): CalendarDateParts | null => {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return null;

    const norm = normalizeFormat(format);
    if (norm === 'dd/mm/yyyy') {
        const parts = parseDdMmYyyyWireValue(trimmed);
        return parts ? { y: parseInt(parts.y, 10), mo: parseInt(parts.mo, 10), d: parseInt(parts.d, 10) } : null;
    }
    if (norm === 'yyyy-mm-dd') {
        const parts = parseIsoPickerValue(trimmed);
        return parts ? { y: parseInt(parts.y, 10), mo: parseInt(parts.mo, 10), d: parseInt(parts.d, 10) } : null;
    }
    const iso = parseIsoPickerValue(trimmed);
    if (iso) return { y: parseInt(iso.y, 10), mo: parseInt(iso.mo, 10), d: parseInt(iso.d, 10) };
    const ddmm = parseDdMmYyyyWireValue(trimmed);
    return ddmm ? { y: parseInt(ddmm.y, 10), mo: parseInt(ddmm.mo, 10), d: parseInt(ddmm.d, 10) } : null;
};

/** Returns true when `raw` parses as a valid calendar date strictly later than today's local date. */
export const isPostmanWireDateInFuture = (
    raw: unknown,
    format: string,
    now: Date = new Date()
): boolean => {
    const parts = parsePostmanWireDate(raw, format);
    if (!parts) return false;
    const candidateOrd = parts.y * 10000 + parts.mo * 100 + parts.d;
    const todayOrd = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    return candidateOrd > todayOrd;
};

/** Strips disallowed characters during manual text entry of a formatted date field. */
export const sanitizePostmanDateTextInput = (raw: string, format: string): string => {
    const norm = normalizeFormat(format);
    if (norm === 'yyyy-mm-dd') {
        return raw.replace(/[^\d-]/g, '').slice(0, 10);
    }
    return raw.replace(/[^\d/]/g, '').slice(0, 10);
};

/** Converts an endpoint wire value to yyyy-MM-dd for `<input type="date">`. */
export const wireDateToPickerValue = (wire: string, format: string): string => {
    const trimmed = (wire ?? '').trim();
    if (!trimmed) return '';

    const norm = normalizeFormat(format);
    if (norm === 'dd/mm/yyyy') {
        const parts = parseDdMmYyyyWireValue(trimmed);
        return parts ? `${parts.y}-${parts.mo}-${parts.d}` : '';
    }
    if (norm === 'yyyy-mm-dd') {
        return parseIsoPickerValue(trimmed) ? trimmed : '';
    }

    const iso = parseIsoPickerValue(trimmed);
    if (iso) return `${iso.y}-${iso.mo}-${iso.d}`;
    const ddmm = parseDdMmYyyyWireValue(trimmed);
    return ddmm ? `${ddmm.y}-${ddmm.mo}-${ddmm.d}` : '';
};

/** Converts a picker yyyy-MM-dd value into the endpoint's declared wire format. */
export const pickerValueToWireDate = (picker: string, format: string): string => {
    const trimmed = (picker ?? '').trim();
    if (!trimmed) return '';

    const iso = parseIsoPickerValue(trimmed);
    if (!iso) return trimmed;

    const norm = normalizeFormat(format);
    if (norm === 'dd/mm/yyyy') {
        return `${iso.d}/${iso.mo}/${iso.y}`;
    }
    if (norm === 'yyyy-mm-dd') {
        return `${iso.y}-${iso.mo}-${iso.d}`;
    }

    return trimmed;
};

export interface PostmanDateMetaHints {
    dateFormat?: string;
    allowFutureDate?: boolean;
    maxDate?: string;
}

const collectHintRows = (entry: any): any[] => {
    if (!entry || typeof entry !== 'object') return [];
    const rows: any[] = [];
    if (Array.isArray(entry.dependencies)) rows.push(...entry.dependencies);
    if (Array.isArray(entry.input?.dependencies)) rows.push(...entry.input.dependencies);
    if (entry.docs && typeof entry.docs === 'object') {
        for (const locale of Object.values(entry.docs as Record<string, any>)) {
            if (Array.isArray(locale?.params)) rows.push(...locale.params);
        }
    }
    return rows;
};

/** Builds a field-keyed map of declared date metadata (`dateFormat`, `allowFutureDate`, `maxDate`) from a static catalog entry. */
export const extractStaticDateMetadataMap = (
    staticEntry: unknown
): Map<string, PostmanDateMetaHints> => {
    const hints = new Map<string, PostmanDateMetaHints>();
    for (const row of collectHintRows(staticEntry)) {
        const field = String(row?.field ?? row?.key ?? '').trim();
        if (!field) continue;
        const prev = hints.get(field) ?? {};
        const dateFormat =
            prev.dateFormat ??
            (typeof row.dateFormat === 'string' && row.dateFormat.trim()
                ? row.dateFormat.trim()
                : undefined);
        const allowFutureDate =
            prev.allowFutureDate !== undefined
                ? prev.allowFutureDate
                : typeof row.allowFutureDate === 'boolean'
                  ? row.allowFutureDate
                  : undefined;
        const maxDate =
            prev.maxDate ??
            (typeof row.maxDate === 'string' && row.maxDate.trim() ? row.maxDate.trim() : undefined);
        if (dateFormat !== undefined || allowFutureDate !== undefined || maxDate !== undefined) {
            hints.set(field, {
                ...(dateFormat !== undefined ? { dateFormat } : {}),
                ...(allowFutureDate !== undefined ? { allowFutureDate } : {}),
                ...(maxDate !== undefined ? { maxDate } : {}),
            });
        }
    }
    return hints;
};

/** Backfills missing date metadata onto API-derived dependencies or params using the bundled catalog entry. */
export const mergeStaticDateMetadata = <
    T extends {
        field?: string;
        key?: string;
        dateFormat?: string;
        allowFutureDate?: boolean;
        maxDate?: string;
    },
>(
    rows: T[] | undefined,
    staticEntry: unknown
): T[] => {
    if (!rows?.length) return rows ?? [];
    const hints = extractStaticDateMetadataMap(staticEntry);
    if (!hints.size) return rows;

    return rows.map((row) => {
        const key = String(row.field ?? row.key ?? '').trim();
        const meta = hints.get(key);
        if (!meta) return row;
        return {
            ...row,
            ...(row.dateFormat ? {} : meta.dateFormat ? { dateFormat: meta.dateFormat } : {}),
            ...(row.allowFutureDate !== undefined
                ? {}
                : meta.allowFutureDate !== undefined
                  ? { allowFutureDate: meta.allowFutureDate }
                  : {}),
            ...(row.maxDate ? {} : meta.maxDate ? { maxDate: meta.maxDate } : {}),
        };
    });
};
