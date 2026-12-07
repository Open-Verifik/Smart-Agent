/**
 * Proportional column sizing and adaptive table density for wide SmartReport tables (#1201).
 */

export interface AutoTableColumn {
    key: string;
    label: string;
}

export interface TableDensityMetrics {
    fontSize: number;
    padX: number;
    padY: number;
}

function clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
}

function formatCellText(raw: unknown): string {
    if (raw == null) return '';
    if (typeof raw === 'string') return raw.trim();
    if (typeof raw === 'number' || typeof raw === 'boolean') return String(raw);
    try {
        return JSON.stringify(raw);
    } catch {
        return String(raw);
    }
}

function longestTokenLength(text: string): number {
    let best = 0;
    for (const part of text.split(/\s+/)) {
        if (part.length > best) best = part.length;
    }
    return best;
}

/**
 * Computes normalized percentage column widths (summing to 100%) from column headers
 * and sample cell values so short codes/dates/statuses are not crushed into mid-word wraps.
 */
export function computeAutoColumnWidths(
    columns: AutoTableColumn[],
    rows: readonly (Record<string, unknown> | readonly unknown[])[] = []
): string[] {
    if (!columns.length) return [];
    const sample = rows.slice(0, 40);

    const weights = columns.map((column, colIndex) => {
        const headerText = String(column.label ?? column.key ?? '').trim();
        const headerToken = Math.min(longestTokenLength(headerText), 16);
        const headerScore = Math.min(headerText.length, 22) * 0.7;

        const lengths: number[] = [];
        let maxShortToken = 0;

        for (const row of sample) {
            const raw = Array.isArray(row) ? row[colIndex] : (row as Record<string, unknown>)?.[column.key];
            const text = formatCellText(raw);
            if (!text) continue;
            lengths.push(Math.min(text.length, 48));
            if (text.length <= 16) {
                const tokenLen = longestTokenLength(text);
                if (tokenLen > maxShortToken) maxShortToken = tokenLen;
            }
        }

        lengths.sort((a, b) => a - b);
        const p75CellLen = lengths.length ? lengths[Math.floor((lengths.length - 1) * 0.75)] : 0;
        const shortTokenFloor = Math.min(maxShortToken, 14) * 1.05;
        const minHeaderFloor = Math.max(6, headerToken * 1.3);
        const rawWeight = Math.max(headerToken * 1.35, headerScore, p75CellLen * 0.85, shortTokenFloor, minHeaderFloor);
        return clamp(rawWeight, minHeaderFloor, 28);
    });

    const total = weights.reduce((sum, w) => sum + w, 0);
    if (!(total > 0)) {
        const equal = `${(100 / columns.length).toFixed(2)}%`;
        return columns.map(() => equal);
    }
    return weights.map((w) => `${((w / total) * 100).toFixed(2)}%`);
}

/**
 * Scales font size and horizontal padding proportionally to column count so dense
 * 8-to-12+ column tables fit cleanly on portrait pages without clipping words mid-character.
 */
export function computeTableDensity(columnCount: number, baseFontSize = 10): TableDensityMetrics {
    const base = Number.isFinite(baseFontSize) && baseFontSize > 0 ? baseFontSize : 10;
    if (columnCount >= 12) return { fontSize: Math.min(base, 7.2), padX: 2.5, padY: 3 };
    if (columnCount >= 10) return { fontSize: Math.min(base, 7.8), padX: 3, padY: 3.5 };
    if (columnCount >= 8) return { fontSize: Math.min(base, 8.5), padX: 4, padY: 4 };
    if (columnCount >= 6) return { fontSize: Math.min(base, 9.5), padX: 4, padY: 4 };
    return { fontSize: base, padX: 8, padY: 5 };
}
