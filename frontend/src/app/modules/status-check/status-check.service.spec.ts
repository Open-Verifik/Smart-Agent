// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { getTestBed, TestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { SessionService } from 'app/core/services/session.service';
import { of } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { StatusCheckService } from './status-check.service';

beforeAll(() => {
    const testBed = getTestBed();
    if (!testBed.platform) {
        testBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    }
});

describe('StatusCheckService public vs signed-in routing', () => {
    let httpWrapperMock: { sendRequest: ReturnType<typeof vi.fn> };
    let isValid = false;

    beforeEach(() => {
        TestBed.resetTestingModule();
        httpWrapperMock = { sendRequest: vi.fn(() => of({ data: [] })) };
        TestBed.configureTestingModule({
            providers: [
                StatusCheckService,
                { provide: HttpWrapperService, useValue: httpWrapperMock },
                { provide: SessionService, useValue: { isTokenValid: () => isValid } },
            ],
        });
    });

    it('uses public endpoints when unauthenticated', () => {
        isValid = false;
        const service = TestBed.inject(StatusCheckService);

        service.getAppFeatures({ sort: 'code' });
        service.getStatusRecord({ where_code: 'colombia_api_registraduria' });

        expect(httpWrapperMock.sendRequest.mock.calls[0][1]).toMatch(/\/v2\/public\/app-features$/);
        expect(httpWrapperMock.sendRequest.mock.calls[1][1]).toMatch(/\/v2\/public\/api-status-records$/);
    });

    it('uses authenticated endpoints when signed in', () => {
        isValid = true;
        const service = TestBed.inject(StatusCheckService);

        service.getAppFeatures({ sort: 'code' });
        service.getStatusRecord({ where_code: 'colombia_api_registraduria' });

        expect(httpWrapperMock.sendRequest.mock.calls[0][1]).toMatch(/\/v2\/app-features$/);
        expect(httpWrapperMock.sendRequest.mock.calls[1][1]).toMatch(/\/v2\/api-status-records$/);
    });
});
