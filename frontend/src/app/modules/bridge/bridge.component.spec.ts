// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { getTestBed, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from 'app/core/auth/auth.service';
import { AuthUtils } from 'app/core/auth/auth.utils';
import { STAFF_SESSION_REVOKED } from 'app/core/auth/session-rejection';
import { AuthApiService } from 'app/core/services/auth-api.service';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { SessionService } from 'app/core/services/session.service';
import { UserService } from 'app/core/user/user.service';
import { BridgeComponent } from './bridge.component';
import { KYC_INCOMPLETE_BRIDGE_MESSAGE } from './bridge-auth-error';
import { BRIDGE_LINK_INVALID_MESSAGE, BRIDGE_SESSION_REVOKED_MESSAGE } from './bridge-session';

beforeAll(() => {
    const testBed = getTestBed();
    if (!testBed.platform) {
        testBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    }
});

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    localStorage.clear();
});

function futureJwt(claims: Record<string, unknown> = {}): string {
    const encode = (value: object) =>
        btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    const exp = Math.floor(Date.now() / 1000) + 60 * 60;
    return `${encode({ alg: 'none', typ: 'JWT' })}.${encode({ exp, ...claims })}.sig`;
}

function httpError(status: number, code: string, message = code): HttpErrorResponse {
    return new HttpErrorResponse({
        status,
        statusText: 'Error',
        url: 'http://localhost:3001/v2/auth/session',
        error: { message, code },
    });
}

const realUser = { _id: 'real-client', role: 'owner', email: 'real@verifik.co' };

async function flush(): Promise<void> {
    for (let i = 0; i < 20; i++) {
        await Promise.resolve();
    }
}

describe('BridgeComponent fail-closed handoff', () => {
    let authApi: { getSession: ReturnType<typeof vi.fn> };
    let httpPost: ReturnType<typeof vi.fn>;
    let router: {
        events: Subject<unknown>;
        navigate: ReturnType<typeof vi.fn>;
        navigateByUrl: ReturnType<typeof vi.fn>;
    };

    beforeEach(() => {
        TestBed.resetTestingModule();
        localStorage.clear();
        authApi = { getSession: vi.fn() };
        httpPost = vi.fn();
        router = {
            events: new Subject(),
            navigate: vi.fn().mockResolvedValue(true),
            navigateByUrl: vi.fn().mockResolvedValue(true),
        };
    });

    async function boot(query: Record<string, string>): Promise<BridgeComponent> {
        const search = new URLSearchParams(query).toString();
        window.history.replaceState({}, '', `/bridge?${search}`);

        TestBed.configureTestingModule({
            providers: [
                AuthService,
                UserService,
                SessionService,
                { provide: AuthApiService, useValue: authApi },
                { provide: Router, useValue: router },
                { provide: MatDialog, useValue: { closeAll: vi.fn(), open: vi.fn() } },
                { provide: HttpClient, useValue: { post: httpPost, get: vi.fn() } },
                { provide: HttpWrapperService, useValue: { sendRequest: vi.fn() } },
                {
                    provide: ActivatedRoute,
                    useValue: {
                        snapshot: {
                            queryParamMap: convertToParamMap(query),
                        },
                    },
                },
            ],
        });

        const bridge = TestBed.runInInjectionContext(() => new BridgeComponent());
        bridge.ngOnInit();
        await flush();
        return bridge;
    }

    function seedStaleSession(token: string): void {
        localStorage.setItem('accessToken', token);
        localStorage.setItem(
            AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY,
            new Date(Date.now() + 60_000).toISOString()
        );
        localStorage.setItem(
            'verifik_account',
            JSON.stringify({ _id: 'stale', email: 'stale@verifik.co' })
        );
        localStorage.setItem('user', JSON.stringify({ _id: 'stale' }));
    }

    function expectClearedSession(): void {
        expect(localStorage.getItem('accessToken')).toBeNull();
        expect(localStorage.getItem(AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY)).toBeNull();
        expect(localStorage.getItem('verifik_account')).toBeNull();
        expect(localStorage.getItem('user')).toBeNull();
    }

    it('strips the token, stays on loading, then stores it and enters only after the session API confirms', async () => {
        vi.useFakeTimers();
        const token = futureJwt({ clientId: 'real-client' });
        const forgedUser = btoa(
            JSON.stringify({ _id: 'forged', role: 'superadmin', email: 'forged@evil.com' })
        );
        const pending = new Subject<unknown>();
        authApi.getSession.mockReturnValue(pending.asObservable());

        const bridge = await boot({
            token,
            user: forgedUser,
            redirect: '/smart-enroll/projects',
        });

        expect(window.location.search).toBe('');
        expect(bridge.status()).toBe('loading');
        expect(authApi.getSession).toHaveBeenCalledTimes(1);
        expect(authApi.getSession).toHaveBeenCalledWith(token);
        expectClearedSession();

        pending.next({ data: { user: realUser } });
        pending.complete();
        await flush();

        expect(bridge.status()).toBe('success');
        expect(localStorage.getItem('accessToken')).toBe(token);
        expect(localStorage.getItem(AuthUtils.ACCESS_TOKEN_EXPIRES_AT_KEY)).toBeTruthy();
        expect(JSON.parse(localStorage.getItem('verifik_account') || '{}')).toEqual(realUser);

        vi.advanceTimersByTime(3000);
        expect(router.navigateByUrl).toHaveBeenCalledWith('/smart-enroll/projects');
        expect(router.navigateByUrl).not.toHaveBeenCalledWith(expect.stringContaining('forged'));
    });

    it.each([
        ['//evil.com/phish'],
        ['/\\evil.com'],
        ['javascript:alert(1)'],
        ['https://evil.com/home'],
    ])('falls back to /home when redirect is %s', async (redirect) => {
        vi.useFakeTimers();
        const token = futureJwt({ clientId: 'real-client' });
        authApi.getSession.mockReturnValue(of({ data: { user: realUser } }));

        const bridge = await boot({ token, redirect });

        expect(bridge.status()).toBe('success');
        vi.advanceTimersByTime(3000);
        expect(router.navigateByUrl).toHaveBeenCalledWith('/home');
    });

    it('fails closed on an invalid token (401) without keeping a session or showing success', async () => {
        const stored = futureJwt({ clientId: 'stored' });
        const incoming = futureJwt({ clientId: 'incoming' });
        seedStaleSession(stored);
        const pending = new Subject<unknown>();
        authApi.getSession.mockReturnValue(pending.asObservable());

        const bridge = await boot({ token: incoming, redirect: '/smart-access/projects' });

        expect(bridge.status()).toBe('loading');
        expect(window.location.search).toBe('');
        expect(authApi.getSession).toHaveBeenCalledWith(incoming);
        expectClearedSession();

        pending.error(httpError(401, 'invalid_token'));
        await flush();

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expect(bridge.errorMessage()).toBe('');
        expectClearedSession();
        expect(router.navigateByUrl).not.toHaveBeenCalled();
        expect(router.navigate).not.toHaveBeenCalled();
    });

    it.each([
        ['a 403', () => httpError(403, 'Forbidden', 'expired_token')],
        ['a network failure', () => new TypeError('Failed to fetch')],
        [
            'a timeout',
            () => Object.assign(new Error('Timeout has occurred'), { name: 'TimeoutError' }),
        ],
    ])('fails closed on %s', async (_label, buildError) => {
        const token = futureJwt({ clientId: 'real-client' });
        seedStaleSession(token);
        authApi.getSession.mockReturnValue(throwError(buildError));

        const bridge = await boot({ token });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expectClearedSession();
        expect(router.navigateByUrl).not.toHaveBeenCalled();
        expect(router.navigate).not.toHaveBeenCalled();
    });

    it('fails closed when the session payload has no user', async () => {
        const token = futureJwt({ clientId: 'real-client' });
        seedStaleSession(token);
        authApi.getSession.mockReturnValue(of({ data: {} }));

        const bridge = await boot({ token });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expectClearedSession();
        expect(router.navigateByUrl).not.toHaveBeenCalled();
    });

    it('fails closed for a revoked staff session and keeps that message distinct', async () => {
        const token = futureJwt({ staffId: 'staff-1', clientId: 'owner-1' });
        seedStaleSession(token);
        authApi.getSession.mockReturnValue(throwError(() => httpError(401, STAFF_SESSION_REVOKED)));

        const bridge = await boot({ token });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_SESSION_REVOKED_MESSAGE);
        expect(bridge.errorTitle()).not.toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expectClearedSession();
        expect(router.navigateByUrl).not.toHaveBeenCalled();
        expect(router.navigate).not.toHaveBeenCalled();
    });

    it('shows the invalid-link error for a non-JWT without calling the session API', async () => {
        const bridge = await boot({ token: 'not-a-jwt' });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expect(authApi.getSession).not.toHaveBeenCalled();
        expectClearedSession();
    });

    it('completes a SmartAccess project-login handoff only after the exchanged token is confirmed', async () => {
        vi.useFakeTimers();
        const exchangeToken = futureJwt({ clientId: 'exchange' });
        const sessionToken = futureJwt({ clientId: 'real-client' });
        httpPost.mockImplementation(() => {
            expect(localStorage.getItem('accessToken')).toBeNull();
            return of({ data: { accessToken: sessionToken } });
        });
        authApi.getSession.mockReturnValue(of({ data: { user: realUser } }));

        const bridge = await boot({
            type: 'login',
            token: exchangeToken,
            redirect: '/smart-access/projects',
        });

        expect(bridge.status()).toBe('success');
        expect(authApi.getSession).toHaveBeenCalledWith(sessionToken);
        expect(localStorage.getItem('accessToken')).toBe(sessionToken);
        expect(JSON.parse(localStorage.getItem('verifik_account') || '{}')).toEqual(realUser);

        vi.advanceTimersByTime(3000);
        expect(router.navigateByUrl).toHaveBeenCalledWith('/smart-access/projects');
    });

    it('does not keep an exchanged SmartEnroll token when the session API returns 401', async () => {
        const exchangeToken = futureJwt({ clientId: 'exchange' });
        const sessionToken = futureJwt({ clientId: 'real-client' });
        httpPost.mockReturnValue(of({ data: { accessToken: sessionToken } }));
        authApi.getSession.mockReturnValue(throwError(() => httpError(401, 'invalid_token')));

        const bridge = await boot({
            type: 'onboarding',
            token: exchangeToken,
            redirect: '/smart-enroll/projects',
        });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expect(authApi.getSession).toHaveBeenCalledWith(sessionToken);
        expectClearedSession();
        expect(router.navigateByUrl).not.toHaveBeenCalled();
    });

    it('keeps the document-verification message when project login returns kyc_incomplete', async () => {
        httpPost.mockReturnValue(
            throwError(() => ({
                status: 409,
                error: { code: 'kyc_incomplete', message: 'kyc_incomplete' },
            }))
        );

        const bridge = await boot({
            type: 'onboarding',
            token: futureJwt({ clientId: 'exchange' }),
        });

        expect(bridge.status()).toBe('error');
        expect(bridge.errorTitle()).toBe(KYC_INCOMPLETE_BRIDGE_MESSAGE);
        expect(authApi.getSession).not.toHaveBeenCalled();
        expectClearedSession();
    });

    it('stores an admin-login token only after the session API confirms it (without calling dead mock sign-in-with-token)', async () => {
        vi.useFakeTimers();
        const token = futureJwt({ clientId: 'admin', personifyId: 'sa-1', role: 'client' });
        const pending = new Subject<unknown>();
        authApi.getSession.mockReturnValue(pending.asObservable());

        const bridge = await boot({ type: 'admin-login', token, redirect: '/home' });

        expect(httpPost).not.toHaveBeenCalled();
        expect(localStorage.getItem('accessToken')).toBeNull();
        expect(bridge.status()).toBe('loading');
        expect(authApi.getSession).toHaveBeenCalledTimes(1);
        expect(authApi.getSession).toHaveBeenCalledWith(token);

        pending.next({ data: { user: realUser } });
        pending.complete();
        await flush();

        expect(bridge.status()).toBe('success');
        expect(localStorage.getItem('accessToken')).toBe(token);
        expect(JSON.parse(localStorage.getItem('verifik_account') || '{}')).toEqual(realUser);

        vi.advanceTimersByTime(3000);
        expect(router.navigateByUrl).toHaveBeenCalledWith('/home');
    });

    it('fails closed on admin-login when token is malformed', async () => {
        const malformed = await boot({ type: 'admin-login', token: 'not-a-jwt', redirect: '/home' });
        expect(malformed.status()).toBe('error');
        expect(malformed.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expect(authApi.getSession).not.toHaveBeenCalled();
        expectClearedSession();
    });

    it('fails closed on admin-login when session API rejects token', async () => {
        const token = futureJwt({ clientId: 'admin', personifyId: 'sa-1' });
        authApi.getSession.mockReturnValue(throwError(() => httpError(401, 'invalid_token')));
        const rejected = await boot({ type: 'admin-login', token, redirect: '/home' });
        expect(rejected.status()).toBe('error');
        expect(rejected.errorTitle()).toBe(BRIDGE_LINK_INVALID_MESSAGE);
        expectClearedSession();
    });
});
