export const SEASONAL_SNOW_STORAGE_KEY = 'verifik.seasonal.snowEnabled';

/**
 * Returns true during the seasonal winter holiday window (December 1 through January 6 inclusive).
 */
export const isSeasonalHolidayDate = (date: Date = new Date()): boolean => {
    const month = date.getMonth();
    const day = date.getDate();
    return month === 11 || (month === 0 && day <= 6);
};

/**
 * Parses `?holiday=true|false` query override for QA and preview outside the seasonal window.
 */
export const parseHolidayQueryOverride = (search: string): boolean | null => {
    if (!search) {
        return null;
    }

    try {
        const raw = new URLSearchParams(search).get('holiday');
        if (raw === null) {
            return null;
        }
        const normalized = raw.trim().toLowerCase();
        if (normalized === 'true' || normalized === '1' || normalized === 'on') {
            return true;
        }
        if (normalized === 'false' || normalized === '0' || normalized === 'off') {
            return false;
        }
    } catch {
        return null;
    }

    return null;
};

/**
 * Resolves initial snow animation state, defaulting off under `prefers-reduced-motion: reduce`
 * unless the user explicitly toggled snow back on in storage.
 */
export const resolveInitialSnowEnabled = (
    storedValue: string | null | undefined,
    prefersReducedMotion: boolean
): boolean => {
    if (storedValue === 'true') {
        return true;
    }
    if (storedValue === 'false') {
        return false;
    }
    return !prefersReducedMotion;
};
