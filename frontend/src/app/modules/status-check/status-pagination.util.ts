export const DEFAULT_STATUS_PAGE_SIZE = 18;
export const STATUS_PAGE_SIZE_OPTIONS = [12, 18, 36] as const;

export interface PaginatedSlice<T> {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    startIndex: number;
    endIndex: number;
    displayStart: number;
    displayEnd: number;
    items: T[];
}

export type PageWindowItem = number | 'ellipsis';

/**
 * Slice a filtered list for a 1-indexed page number while clamping bounds cleanly.
 */
export const paginateStatusItems = <T>(
    items: T[] | null | undefined,
    requestedPage: number,
    pageSize: number = DEFAULT_STATUS_PAGE_SIZE
): PaginatedSlice<T> => {
    const list = items || [];
    const safePageSize = Number.isFinite(pageSize) && pageSize > 0 ? Math.floor(pageSize) : DEFAULT_STATUS_PAGE_SIZE;
    const totalItems = list.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
    const safePage = Math.min(Math.max(1, Math.floor(requestedPage || 1)), totalPages);

    if (totalItems === 0) {
        return {
            page: 1,
            pageSize: safePageSize,
            totalItems: 0,
            totalPages: 1,
            startIndex: 0,
            endIndex: 0,
            displayStart: 0,
            displayEnd: 0,
            items: [],
        };
    }

    const startIndex = (safePage - 1) * safePageSize;
    const endIndex = Math.min(startIndex + safePageSize, totalItems);

    return {
        page: safePage,
        pageSize: safePageSize,
        totalItems,
        totalPages,
        startIndex,
        endIndex,
        displayStart: startIndex + 1,
        displayEnd: endIndex,
        items: list.slice(startIndex, endIndex),
    };
};

/**
 * Build a compact numbered pagination strip with ellipsis for large status boards.
 */
export const buildStatusPageWindow = (
    currentPage: number,
    totalPages: number
): PageWindowItem[] => {
    const safeTotal = Math.max(1, Math.floor(totalPages || 1));
    const current = Math.min(Math.max(1, Math.floor(currentPage || 1)), safeTotal);

    if (safeTotal <= 7) {
        return Array.from({ length: safeTotal }, (_, idx) => idx + 1);
    }

    const pages: PageWindowItem[] = [1];

    if (current > 3) {
        pages.push('ellipsis');
    }

    const windowStart = Math.max(2, current - 1);
    const windowEnd = Math.min(safeTotal - 1, current + 1);

    for (let page = windowStart; page <= windowEnd; page += 1) {
        pages.push(page);
    }

    if (current < safeTotal - 2) {
        pages.push('ellipsis');
    }

    pages.push(safeTotal);

    return pages;
};
