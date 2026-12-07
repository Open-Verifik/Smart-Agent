import { describe, expect, it } from 'vitest';
import {
    buildStatusPageWindow,
    DEFAULT_STATUS_PAGE_SIZE,
    paginateStatusItems,
} from './status-pagination.util';

describe('status-pagination.util', () => {
    describe('paginateStatusItems', () => {
        it('returns empty slice cleanly when list is empty', () => {
            expect(paginateStatusItems([], 3, 18)).toEqual({
                page: 1,
                pageSize: 18,
                totalItems: 0,
                totalPages: 1,
                startIndex: 0,
                endIndex: 0,
                displayStart: 0,
                displayEnd: 0,
                items: [],
            });
        });

        it('slices 407 items across 18-item pages and clamps out-of-range page numbers', () => {
            const items = Array.from({ length: 407 }, (_, i) => i + 1);

            const page1 = paginateStatusItems(items, 1, DEFAULT_STATUS_PAGE_SIZE);
            expect(page1.totalPages).toBe(23);
            expect(page1.displayStart).toBe(1);
            expect(page1.displayEnd).toBe(18);
            expect(page1.items).toHaveLength(18);
            expect(page1.items[0]).toBe(1);
            expect(page1.items[17]).toBe(18);

            const page23 = paginateStatusItems(items, 99, 18);
            expect(page23.page).toBe(23);
            expect(page23.displayStart).toBe(397);
            expect(page23.displayEnd).toBe(407);
            expect(page23.items).toEqual([397, 398, 399, 400, 401, 402, 403, 404, 405, 406, 407]);
        });
    });

    describe('buildStatusPageWindow', () => {
        it('renders all page numbers when totalPages <= 7', () => {
            expect(buildStatusPageWindow(2, 5)).toEqual([1, 2, 3, 4, 5]);
        });

        it('places ellipses cleanly at start, middle, and end for 23 pages', () => {
            expect(buildStatusPageWindow(1, 23)).toEqual([1, 2, 'ellipsis', 23]);
            expect(buildStatusPageWindow(10, 23)).toEqual([
                1,
                'ellipsis',
                9,
                10,
                11,
                'ellipsis',
                23,
            ]);
            expect(buildStatusPageWindow(22, 23)).toEqual([1, 'ellipsis', 21, 22, 23]);
        });
    });
});
