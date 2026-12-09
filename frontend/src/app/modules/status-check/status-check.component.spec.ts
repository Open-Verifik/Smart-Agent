// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { ChangeDetectorRef } from '@angular/core';
import { getTestBed, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { TranslocoService } from '@jsverse/transloco';
import { SessionService } from 'app/core/services/session.service';
import { of, Subject } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { StatusCheckComponent } from './status-check.component';
import { StatusCheckService } from './status-check.service';

beforeAll(() => {
    const testBed = getTestBed();
    if (!testBed.platform) {
        testBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    }
});

describe('StatusCheckComponent', () => {
    let component: StatusCheckComponent;
    let statusServiceMock: {
        getAppFeatures: ReturnType<typeof vi.fn>;
        getIncidentsSubscriptions: ReturnType<typeof vi.fn>;
        getStatusRecord: ReturnType<typeof vi.fn>;
    };

    const featuresFixture = [
        {
            _id: 'f1',
            code: 'colombia_api_registraduria',
            name: 'Colombian ID',
            country: 'Colombia',
            baseCategory: 'identity',
            group: 'apiRequest',
            url: '/v2/co/registraduria',
        },
        {
            _id: 'f2',
            code: 'mexico_api_curp',
            name: 'Mexico CURP',
            country: 'Mexico',
            baseCategory: 'identity',
            group: 'apiRequest',
            url: '/v2/mx/curp',
        },
        {
            _id: 'f3',
            code: 'chile_api_run',
            name: 'Chile RUN',
            country: 'Chile',
            baseCategory: 'government',
            group: 'apiRequest',
            url: '/v2/cl/run',
        },
    ];

    beforeEach(() => {
        TestBed.resetTestingModule();

        statusServiceMock = {
            getAppFeatures: vi.fn(() => of({ data: featuresFixture })),
            getIncidentsSubscriptions: vi.fn(() =>
                of({
                    data: [{ _id: 'sub1', appFeature: { code: 'colombia_api_registraduria' } }],
                })
            ),
            getStatusRecord: vi.fn(({ where_code }: { where_code: string }) => {
                const now = '2026-12-07T18:00:00.000Z';
                if (where_code === 'mexico_api_curp') {
                    return of({
                        data: [
                            { status: 'degraded', responseTime: 850, createdAt: now },
                            { status: 'ok', responseTime: 220, createdAt: '2026-12-07T17:45:00.000Z' },
                        ],
                    });
                }
                if (where_code === 'chile_api_run') {
                    return of({
                        data: [{ status: 'failed', responseTime: 3400, createdAt: now }],
                    });
                }
                return of({
                    data: [
                        { status: 'ok', responseTime: 180, createdAt: now },
                        { status: 'ok', responseTime: 140, createdAt: '2026-12-07T17:45:00.000Z' },
                    ],
                });
            }),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: StatusCheckService, useValue: statusServiceMock },
                {
                    provide: SessionService,
                    useValue: {
                        isTokenValid: vi.fn(() => true),
                        openAuthModal: vi.fn(),
                    },
                },
                {
                    provide: TranslocoService,
                    useValue: {
                        translate: (key: string) =>
                            key === 'categories.identity' ? 'Identity Verification' : key,
                        langChanges$: new Subject<string>(),
                    },
                },
                { provide: MatDialog, useValue: { open: vi.fn() } },
                { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() } },
            ],
        });

        component = TestBed.runInInjectionContext(() => new StatusCheckComponent());
    });

    it('summarizes operational, issues, subscribed counts, and precomputes SVG latency sparklines', () => {
        component.ngOnInit();

        expect(component.loading).toBe(false);
        expect(component.dataSource).toHaveLength(3);
        expect(component.overviewSummary.total).toBe(3);
        expect(component.overviewSummary.operational).toBe(1);
        expect(component.overviewSummary.degraded).toBe(1);
        expect(component.overviewSummary.down).toBe(1);
        expect(component.overviewSummary.issues).toBe(2);
        expect(component.overviewSummary.subscribed).toBe(1);
        // Sorted latencies [180, 850, 3400] -> median = 850
        expect(component.overviewSummary.medianLatencyMs).toBe(850);

        const first = component.dataSource.find(
            (i) => i.subject.method.code === 'colombia_api_registraduria'
        );
        expect(first.subject.isSubscribed).toBe(true);
        expect(first.subject.sparkline.hasData).toBe(true);
        expect(first.subject.sparkline.minMs).toBe(140);
        expect(first.subject.sparkline.maxMs).toBe(180);
    });

    it('filters by health lane (issues / subscribed), category, market, and resets cleanly', () => {
        component.ngOnInit();

        component.setHealthFilter('issues');
        expect(component.filteredData.map((d) => d.subject.method.code).sort()).toEqual([
            'chile_api_run',
            'mexico_api_curp',
        ]);

        component.setHealthFilter('subscribed');
        expect(component.filteredData.map((d) => d.subject.method.code)).toEqual([
            'colombia_api_registraduria',
        ]);

        component.clearFilters();
        expect(component.filteredData).toHaveLength(3);
        expect(component.hasActiveFilters()).toBe(false);

        component.toggleCountry('Mexico');
        expect(component.filteredData).toHaveLength(1);
        expect(component.filteredData[0].subject.method.code).toBe('mexico_api_curp');

        component.setCategory('government');
        expect(component.filteredData).toHaveLength(0);

        component.clearFilters();
        expect(component.filteredData).toHaveLength(3);
    });

    it('toggles pure inline latency chart mode without ApexCharts and resolves category labels', () => {
        component.ngOnInit();

        const item = component.dataSource[0];
        expect(item.subject.showGraph).toBe(false);

        component.toggleView(item, 'graph');
        expect(item.subject.showGraph).toBe(true);
        expect(item.subject.sparkline.linePath).toContain('M ');

        component.toggleView(item, 'uptime');
        expect(item.subject.showGraph).toBe(false);

        expect(component.categoryLabel('identity')).toBe('Identity Verification');
        expect(component.categoryLabel('custom_type')).toBe('Custom Type');
        expect(component.countryDisplayLabel('world')).toBe('World');
        expect(component.countryDisplayLabel('Global')).toBe('Global');
    });

    it('lazy-loads only the visible page of endpoints and reuses cached results when paginating', () => {
        const manyFeatures = Array.from({ length: 25 }, (_, i) => ({
            _id: `f-${i}`,
            code: `api_endpoint_${i}`,
            name: `Endpoint ${i}`,
            country: i % 2 === 0 ? 'Colombia' : 'Mexico',
            baseCategory: 'identity',
            group: 'apiRequest',
            url: `/v2/endpoint/${i}`,
        }));

        statusServiceMock.getAppFeatures.mockReturnValueOnce(of({ data: manyFeatures }));
        statusServiceMock.getStatusRecord.mockClear();

        component.ngOnInit();

        // Only page 1 (18 endpoints) is requested initially instead of all 25
        expect(component.loading).toBe(false);
        expect(component.dataSource).toHaveLength(25);
        expect(component.pagedData).toHaveLength(18);
        expect(component.totalPages).toBe(2);
        expect(component.hydratedCount).toBe(18);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(18);

        // Moving to page 2 fetches only the remaining 7 endpoints
        component.goToPage(2);
        expect(component.currentPage).toBe(2);
        expect(component.pagedData).toHaveLength(7);
        expect(component.hydratedCount).toBe(25);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(25);

        // Revisiting page 1 uses in-memory cache (zero extra HTTP calls)
        component.goToPage(1);
        expect(component.currentPage).toBe(1);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(25);
    });

    it('deduplicates sameCodeData requests across VIN/Plate pairs and supports scanAllStatuses', () => {
        const featuresWithPair = [
            ...featuresFixture,
            {
                _id: 'f-vin',
                code: 'colombia_api_vehicle_complete_by_vin',
                name: 'Vehicle by VIN',
                country: 'Colombia',
                baseCategory: 'vehicle',
                group: 'apiRequest',
                url: '/v2/co/vin',
            },
            {
                _id: 'f-plate',
                code: 'colombia_api_vehicle_complete_by_plate',
                name: 'Vehicle by Plate',
                country: 'Colombia',
                baseCategory: 'vehicle',
                group: 'apiRequest',
                url: '/v2/co/plate',
            },
        ];

        statusServiceMock.getAppFeatures.mockReturnValueOnce(of({ data: featuresWithPair }));
        statusServiceMock.getStatusRecord.mockClear();
        component.setPageSize(2);
        component.ngOnInit();

        // Page 1 shows 2 endpoints -> only 2 requests on init
        expect(component.hydratedCount).toBe(2);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(2);

        // Scan all remaining endpoints -> VIN & Plate share 1 HTTP call (so +2 calls, not +3!)
        component.scanAllStatuses();
        expect(component.hydratedCount).toBe(5);
        expect(component.scanningAll).toBe(false);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(4);
    });

    it('renders publicly for unauthenticated visitors without calling incident subscriptions and opens sign-in on subscribe click', () => {
        const sessionMock = {
            isTokenValid: vi.fn(() => false),
            openAuthModal: vi.fn(),
        };

        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                { provide: StatusCheckService, useValue: statusServiceMock },
                { provide: SessionService, useValue: sessionMock },
                {
                    provide: TranslocoService,
                    useValue: {
                        translate: (key: string) => key,
                        langChanges$: new Subject<string>(),
                    },
                },
                { provide: MatDialog, useValue: { open: vi.fn() } },
                { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn(), detectChanges: vi.fn() } },
            ],
        });

        const publicComponent = TestBed.runInInjectionContext(() => new StatusCheckComponent());
        publicComponent.ngOnInit();

        expect(publicComponent.isSignedIn).toBe(false);
        expect(statusServiceMock.getAppFeatures).toHaveBeenCalledTimes(1);
        expect(statusServiceMock.getStatusRecord).toHaveBeenCalledTimes(3);
        expect(statusServiceMock.getIncidentsSubscriptions).not.toHaveBeenCalled();

        publicComponent.openDialog(publicComponent.dataSource[0]);
        expect(sessionMock.openAuthModal).toHaveBeenCalledTimes(1);
    });
});
