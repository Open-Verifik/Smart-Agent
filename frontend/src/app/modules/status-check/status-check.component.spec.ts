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
    });
});
