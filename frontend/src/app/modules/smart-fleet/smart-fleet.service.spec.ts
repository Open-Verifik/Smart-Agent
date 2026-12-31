// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { HttpClient } from '@angular/common/http';
import { effect } from '@angular/core';
import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { defer, of, throwError } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { SmartFleetService } from './smart-fleet.service';

const MAX_ROUNDS = 10;

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

describe('SmartFleetService.ensureDashboard', () => {
    const get = vi.fn();
    let service: SmartFleetService;

    /** Calls it from an effect, as the navigation bar does, and lets the page settle. */
    const openPage = () => {
        TestBed.runInInjectionContext(() => effect(() => service.ensureDashboard()));

        for (let round = 0; round < MAX_ROUNDS; round += 1) TestBed.flushEffects();
    };

    beforeEach(() => {
        get.mockReset();
        service = new SmartFleetService({ get } as unknown as HttpClient);
    });

    it('asks once when the server fails, instead of repeating without end', () => {
        let requests = 0;

        get.mockReturnValue(
            defer(() => {
                requests += 1;

                return requests > MAX_ROUNDS ? of({ data: {} }) : throwError(() => new Error('500'));
            })
        );
        openPage();

        expect(requests).toBe(1);
        expect(service.isLoadingDashboard()).toBe(false);
    });

    it('tries again when the person opens another page after a failure', () => {
        get.mockReturnValueOnce(throwError(() => new Error('500'))).mockReturnValue(of({ data: { sandboxMode: true } }));
        openPage();
        openPage();

        expect(get).toHaveBeenCalledTimes(2);
        expect(service.dashboard()).toEqual({ sandboxMode: true });
    });

    it('does not ask again once the dashboard is loaded', () => {
        get.mockReturnValue(of({ data: {} }));
        openPage();
        openPage();

        expect(get).toHaveBeenCalledTimes(1);
    });
});
