// @vitest-environment jsdom
import 'zone.js';
import '@angular/compiler';
import { provideHttpClient } from '@angular/common/http';
import {
    HttpTestingController,
    provideHttpClientTesting,
    type TestRequest,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { ChangeDetectorRef } from '@angular/core';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { AppRegistrationDetail } from '../projects/smart-enroll-projects.types';
import { buildQueueReasons } from './review-queue.util';
import { SmartEnrollReviewQueueComponent } from './smart-enroll-review-queue.component';

const HOUR = 3600_000;
const rows = (from: number, count: number, ageHours = 48) =>
    Array.from({ length: count }, (_, index) => ({
        _id: `r${from + index}`,
        status: 'NEEDS_MANUAL_VERIFICATION',
        createdAt: new Date(Date.now() - ageHours * HOUR + (from + index) * 1000).toISOString(),
        project: { _id: 'p1', name: 'Shop' },
    }));

describe('review queue paging', () => {
    let http: HttpTestingController;
    let queue: SmartEnrollReviewQueueComponent;

    const next = (path: string): TestRequest =>
        http.expectOne((request) => request.url.endsWith(path));
    const ticketsEmpty = () => next('/support-tickets').flush({ data: [], total: 0 });

    beforeAll(() => {
        TestBed.resetTestEnvironment();
        TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
    });

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                {
                    provide: StaffPermissionService,
                    useValue: { can: () => true, canAny: () => true },
                },
                { provide: Router, useValue: {} },
                { provide: TranslocoService, useValue: { translate: (key: string) => key } },
                { provide: ChangeDetectorRef, useValue: { markForCheck: () => undefined } },
            ],
        });
        http = TestBed.inject(HttpTestingController);
        queue = TestBed.runInInjectionContext(() => new SmartEnrollReviewQueueComponent());
    });

    it('counts every pending case and loads the next page on request', () => {
        queue.loadQueue();
        ticketsEmpty();
        next('/app-registrations').flush({ data: rows(0, 50), total: 120 });

        // The whole page is overdue, so the server has to count the rest.
        const overdue = next('/app-registrations');
        expect(overdue.request.params.get('whereLTE_createdAt')).toBeTruthy();
        overdue.flush({ data: [], total: 118 });

        expect(queue.counts).toEqual({ all: 120, slaRisk: 118, kyc: 120, ticket: 0 });
        expect(queue.hasMore).toBe(true);

        queue.loadMore();
        const second = next('/app-registrations');
        expect(second.request.params.get('page')).toBe('2');
        // One case comes back twice because another one was resolved in between.
        second.flush({ data: rows(49, 50), total: 119 });

        expect(queue.items).toHaveLength(99);
        expect(queue.counts.kyc).toBe(119);
        expect(queue.items[0].id).toBe('kyc-r0');

        queue.loadMore();
        next('/app-registrations').flush({ data: rows(99, 20), total: 119 });
        expect(queue.hasMore).toBe(false);
        http.verify();
    });

    it('counts the overdue cases itself when the page reaches a recent one', () => {
        queue.loadQueue();
        ticketsEmpty();
        next('/app-registrations').flush({ data: [...rows(0, 2), ...rows(2, 48, 1)], total: 90 });

        expect(queue.counts.slaRisk).toBe(2);
        http.verify();
    });

    it('keeps the loaded cases and names the queue when the next page fails', () => {
        queue.loadQueue();
        ticketsEmpty();
        next('/app-registrations').flush({ data: rows(0, 50, 1), total: 60 });

        queue.loadMore();
        next('/app-registrations').flush('', { status: 500, statusText: 'Error' });

        expect(queue.items).toHaveLength(50);
        expect(queue.failedSources).toEqual(['SmartEnroll']);
        expect(queue.hasMore).toBe(true);
        expect(queue.loading).toBe(false);
    });
});

describe('review queue reasons', () => {
    it('uses the reasons of the record page in a short wording', () => {
        const record = {
            _id: 'r1',
            status: 'NEEDS_MANUAL_VERIFICATION',
            projectFlow: { documents: { criminalHistoryVerification: true } },
            documentValidation: { documentType: 'CC', criminalData: {} },
            compareFaceVerification: { result: { score: 0.4, passed: false } },
        } as unknown as AppRegistrationDetail;

        expect(buildQueueReasons(record).map((reason) => reason.key)).toEqual([
            'reviewQueue.reason.faceCompareFailed',
            'reviewQueue.reason.backgroundNotRun',
        ]);
    });

    it('has a short wording for every reason in every language', () => {
        for (const locale of ['en', 'es', 'fr', 'ja', 'ko', 'pt', 'zh']) {
            const texts = JSON.parse(
                readFileSync(resolve(process.cwd(), `public/i18n/${locale}.json`), 'utf8')
            );
            expect(Object.keys(texts.reviewQueue.reason).sort()).toEqual(
                Object.keys(texts.smartEnrollProjects.recordDetail.manualReason).sort()
            );
        }
    });
});
