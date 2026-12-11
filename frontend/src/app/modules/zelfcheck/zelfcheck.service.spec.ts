import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { environment } from 'environments/environment';
import type { ZelfCheckDashboard, ZelfCheckSite } from './zelfcheck.models';
import { ZelfCheckService } from './zelfcheck.service';

const site: ZelfCheckSite = {
    siteId: '68f000000000000000000001',
    siteKey: 'zc_site_abc123',
    name: 'My website',
    domains: ['example.com'],
    plan: 'growth',
    billingStatus: 'active',
    stripeCustomerId: null,
    stripeSubscriptionId: null,
    createdAt: '2026-12-01T00:00:00.000Z',
};

describe('ZelfCheckService', () => {
    let service: ZelfCheckService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(ZelfCheckService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    it('lists sites from the protected endpoint', () => {
        let rows: ZelfCheckSite[] = [];
        service.listSites().subscribe((res) => (rows = res));

        const req = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites`);
        expect(req.request.method).toBe('GET');
        req.flush({ data: [site] });
        expect(rows).toEqual([site]);
        httpMock.verify();
    });

    it('creates a site and splits the once-only secret out of the site record', () => {
        let result: { site: ZelfCheckSite; secret: string } | null = null;
        service
            .createSite({ name: 'My website', domains: ['example.com'], plan: 'free' })
            .subscribe((res) => (result = res));

        const req = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites`);
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ name: 'My website', domains: ['example.com'], plan: 'free' });
        req.flush({ data: { ...site, secret: 'zc_secret_once' } });
        expect(result?.site).toEqual(site);
        expect(result?.secret).toBe('zc_secret_once');
        expect('secret' in (result?.site ?? {})).toBe(false);
        httpMock.verify();
    });

    it('loads the dashboard with usage and recent verifications', () => {
        const dashboard: ZelfCheckDashboard = {
            site,
            usage: {
                verificationsThisPeriod: 120,
                included: 5000,
                overage: 0,
                overageUsdPerVerification: 0.05,
                overageAmountUsd: 0,
            },
            recentVerifications: [
                { timestamp: '2026-12-10T10:00:00.000Z', action: 'signup', nullifier: 'abc123' },
            ],
        };
        let loaded: ZelfCheckDashboard | null = null;
        service.getDashboard(site.siteId).subscribe((res) => (loaded = res));

        const req = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites/${site.siteId}/dashboard`);
        expect(req.request.method).toBe('GET');
        req.flush({ data: dashboard });
        expect(loaded).toEqual(dashboard);
        httpMock.verify();
    });

    it('saves domains and rotates the secret as separate calls', () => {
        let saved: string[] = [];
        service.updateDomains(site.siteId, ['example.com', 'app.example.com']).subscribe((res) => (saved = res));
        const patch = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites/${site.siteId}/domains`);
        expect(patch.request.method).toBe('PATCH');
        patch.flush({ data: { domains: ['example.com', 'app.example.com'] } });
        expect(saved).toEqual(['example.com', 'app.example.com']);

        let secret = '';
        service.rotateSecret(site.siteId).subscribe((res) => (secret = res));
        const rotate = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites/${site.siteId}/rotate-secret`);
        expect(rotate.request.method).toBe('POST');
        rotate.flush({ data: { secret: 'zc_secret_new' } });
        expect(secret).toBe('zc_secret_new');
        httpMock.verify();
    });

    it('never sends a secret on read calls', () => {
        service.getSite(site.siteId).subscribe();
        const req = httpMock.expectOne(`${environment.apiUrl}/v2/zelfcheck/sites/${site.siteId}`);
        expect(req.request.method).toBe('GET');
        expect(JSON.stringify(req.request.body ?? {})).not.toContain('secret');
        req.flush({ data: site });
        httpMock.verify();
    });
});
