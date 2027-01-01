import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, catchError, map, of, switchMap, throwError } from 'rxjs';
import type { ClientSettingsOverrideSnapshot } from 'app/core/client-settings/override-conditions';
import { StaffPermissionService } from 'app/core/permissions';

import type {
    EnrollProjectMember,
    EnrollStaffRef,
    PaginatedResponse,
    ProjectMemberLookupRow,
} from '../../smart-enroll/projects/smart-enroll-projects.types';
import { projectHasLoginFlow } from './login-flow.util';
import type {
    AccessProject,
    AccessProjectFlow,
    AppLoginListFilters,
    AppLoginRow,
    AuthDeviceRow,
    AuthDirectory,
    AuthDirectoryAddPreview,
    AuthDirectoryRemovePreview,
    AuthRiskEventRow,
    AuthSessionRow,
    AuthUserRow,
    CreateStepUpChallengePayload,
    PasskeyCredentialRow,
    SmartAccessAuthProtectionConfig,
    SmartAccessOidcClientConfig,
    SmartAccessUsageSummary,
    SmartAccessWebhookOption,
    SmartAccessWebhookSigningConfig,
    SmartAccessWebhookTestResult,
    StepUpChallengeResponse,
    VerifyStepUpProofPayload,
    VerifyStepUpProofResponse,
} from './smart-access-projects.types';
import { openableProject } from 'app/core/projects/openable-project.util';

const LOGIN_TYPE = 'login';

const CLIENT_LIST_PARAMS: Record<string, string | string[]> = {
    with: ['projectFlows'],
    sort: '-updatedAt',
    populates: ['projectMembers', 'projectMembers.staff', 'client'],
    select: '_id name client team visibility projectFlows branding projectMembers demoMode demoOTP version updatedAt createdAt currentStep lastStep status',
};

const STAFF_LIST_PARAMS: Record<string, string | string[]> = {
    with: ['projectFlows'],
    populates: ['projectMembers', 'projectMembers.staff'],
    select: '_id name client team visibility projectFlows branding projectMembers demoMode demoOTP updatedAt createdAt currentStep lastStep status',
};

@Injectable({ providedIn: 'root' })
export class SmartAccessProjectsService {
    private _http = inject(HttpClient);
    private _perm = inject(StaffPermissionService);

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    private get authHeaders(): Record<string, string> {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    parseStoredUser(): { staff?: string; canonicalRole?: string } | null {
        const raw = localStorage.getItem('verifik_account') || localStorage.getItem('user');
        if (!raw) return null;
        try {
            const parsed = JSON.parse(raw) as {
                _id?: string;
                staff?: string;
                isStaff?: boolean;
                canonicalRole?: string;
                role?: string;
            };
            const staffId = parsed.staff || (parsed.isStaff ? parsed._id : undefined);
            const canonicalRole =
                parsed.canonicalRole || (parsed.role === 'administrador' ? 'admin' : parsed.role);
            return { staff: staffId, canonicalRole };
        } catch {
            return null;
        }
    }

    /** Active Smart Access subscriptions — mirrors enroll plan gate pattern. */
    getActiveSmartAccessPlans(): Observable<{ data: unknown[] }> {
        const params: Record<string, string | string[]> = {
            sort: 'startDate',
            where_status: 'active',
            populates: ['plan'],
        };
        return this._http.get<{ data: unknown[] }>(`${this.apiUrl}/v2/client-smart-access-plans`, {
            params,
            headers: this.authHeaders,
        });
    }

    /** Client settings for subscription override checks (JWT-scoped). */
    getClientSettings(): Observable<{ data?: ClientSettingsOverrideSnapshot }> {
        return this._http
            .get<{ data?: ClientSettingsOverrideSnapshot }>(`${this.apiUrl}/v2/client-settings`, {
                params: { findOne: 'true' },
                headers: this.authHeaders,
            })
            .pipe(
                catchError((err) => {
                    console.error('Error loading client settings:', err);
                    return throwError(() => err);
                })
            );
    }

    listProjects(team?: string): Observable<AccessProject[]> {
        const user = this.parseStoredUser();
        if (user?.staff && !this._perm.canViewAllTeams() && user.canonicalRole !== 'admin') {
            return this._fetchStaffProjectIds(user.staff).pipe(
                switchMap((ids) => {
                    if (!ids.length) return of([]);
                    return this._getProjectsByIds(ids, team);
                })
            );
        }
        return this._getProjectsClient(team);
    }

    getProject(id: string): Observable<AccessProject | null> {
        const params: Record<string, string | string[]> = {
            with: ['projectFlows'],
            type: LOGIN_TYPE,
            populates: ['client', 'projectMembers', 'projectMembers.staff'],
        };
        return this._http
            .get<{ data: AccessProject }>(`${this.apiUrl}/v2/projects/${id}`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => openableProject(res?.data)),
                catchError((err) => {
                    console.error('Error loading Smart Access project:', err);
                    return throwError(() => err);
                })
            );
    }

    deleteAppLogin(id: string): Observable<unknown> {
        return this._http.delete(`${this.apiUrl}/v2/app-logins/${id}`, { headers: this.authHeaders }).pipe(
            catchError((err) => {
                console.error('Error deleting app login:', err);
                return throwError(() => err);
            })
        );
    }

    getAppLogin(id: string): Observable<AppLoginRow | null> {
        return this._http
            .get<{ data: AppLoginRow }>(`${this.apiUrl}/v2/app-logins/${id}`, {
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => res?.data ?? null),
                catchError((err) => {
                    console.error('Error loading app login:', err);
                    return throwError(() => err);
                })
            );
    }

    listAppLogins(
        projectId: string,
        page: number,
        pageSize: number,
        filters: AppLoginListFilters = {}
    ): Observable<PaginatedResponse<AppLoginRow>> {
        const params: Record<string, string | string[]> = {
            page: String(page),
            perPage: String(pageSize),
            sort: filters.sort?.trim() || '-createdAt',
            where_project: projectId,
            populates: ['emailValidation', 'phoneValidation', 'biometricValidation', 'biometricValidation.face', 'accessControlLog'],
        };

        const term = filters.search?.trim();
        if (term) {
            params['?like_name'] = term;
            params['?like_email'] = term;
            params['?like_phone'] = term;
        }

        const status = filters.status?.trim();
        if (status && status !== 'all') {
            params.where_status = status;
        }

        if (filters.createdFrom) params.whereGTE_createdAt = filters.createdFrom;
        if (filters.createdTo) params.whereLTE_createdAt = filters.createdTo;

        return this._http.get<PaginatedResponse<AppLoginRow>>(`${this.apiUrl}/v2/app-logins`, {
            params,
            headers: this.authHeaders,
        });
    }

    getProjectFlowWhiteList(payload: Record<string, string | number>): Observable<PaginatedResponse<unknown>> {
        return this._http.get<PaginatedResponse<unknown>>(`${this.apiUrl}/v2/project-flow-white-lists`, {
            params: payload as Record<string, string | string[]>,
            headers: this.authHeaders,
        });
    }

    deleteWhitelistEntry(id: string): Observable<unknown> {
        return this._http.delete(`${this.apiUrl}/v2/project-flow-white-lists/${id}`, {
            headers: this.authHeaders,
        });
    }

    updateProjectFlow(flowId: string, payload: Record<string, unknown>): Observable<{ data: AccessProjectFlow }> {
        return this._http.put<{ data: AccessProjectFlow }>(`${this.apiUrl}/v2/project-flows/${flowId}`, payload, {
            headers: this.authHeaders,
        });
    }

    getProjectMembers(projectId: string): Observable<EnrollProjectMember[]> {
        const params: Record<string, string | string[]> = {
            where_project: projectId,
            populates: ['staff'],
        };
        return this._http
            .get<PaginatedResponse<EnrollProjectMember>>(`${this.apiUrl}/v2/project-members`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(map((res) => res?.data ?? []));
    }

    getStaffList(params: Record<string, string | string[]>): Observable<EnrollStaffRef[]> {
        return this._http
            .get<PaginatedResponse<EnrollStaffRef>>(`${this.apiUrl}/v2/staff`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(map((res) => res?.data ?? []));
    }

    postProjectMember(payload: { client: string; project: string; role: string; staff: string }): Observable<unknown> {
        return this._http.post(`${this.apiUrl}/v2/project-members`, payload, { headers: this.authHeaders });
    }

    updateProjectMember(memberId: string, payload: { role: string }): Observable<unknown> {
        return this._http.put(`${this.apiUrl}/v2/project-members/${memberId}`, payload, {
            headers: this.authHeaders,
        });
    }

    deleteProjectMember(memberId: string): Observable<unknown> {
        return this._http.delete(`${this.apiUrl}/v2/project-members/${memberId}`, {
            headers: this.authHeaders,
        });
    }

    listAuthUsers(
        projectId: string,
        page = 1,
        perPage = 20,
        filters: { search?: string; status?: string; sort?: string; usedHere?: boolean } = {}
    ): Observable<PaginatedResponse<AuthUserRow>> {
        const params: Record<string, string> = {
            project: projectId,
            page: String(page),
            perPage: String(perPage),
            sort: filters.sort?.trim() || '-lastLoginAt',
        };
        if (filters.search?.trim()) params['search'] = filters.search.trim();
        if (filters.status && filters.status !== 'all') params['status'] = filters.status;
        if (filters.usedHere) params['usedHere'] = 'true';
        return this._http.get<PaginatedResponse<AuthUserRow>>(`${this.apiUrl}/v3/auth/users`, {
            params,
            headers: this.authHeaders,
        });
    }

    blockAuthUser(userId: string, reason = ''): Observable<{ data: { user: AuthUserRow; revokedSessions: number } }> {
        return this._http.post<{ data: { user: AuthUserRow; revokedSessions: number } }>(
            `${this.apiUrl}/v3/auth/users/${userId}/block`,
            { reason },
            { headers: this.authHeaders }
        );
    }

    unblockAuthUser(userId: string): Observable<{ data: AuthUserRow }> {
        return this._http.post<{ data: AuthUserRow }>(
            `${this.apiUrl}/v3/auth/users/${userId}/unblock`,
            {},
            { headers: this.authHeaders }
        );
    }

    eraseAuthUser(userId: string): Observable<{ data: { erased: boolean; userId: string; deletedSessions: number } }> {
        return this._http.delete<{ data: { erased: boolean; userId: string; deletedSessions: number } }>(
            `${this.apiUrl}/v3/auth/users/${userId}`,
            { headers: this.authHeaders }
        );
    }

    resetAuthUserMfa(userId: string): Observable<{ data: { reset: boolean; userId: string; deletedFactors: number } }> {
        return this._http.delete<{ data: { reset: boolean; userId: string; deletedFactors: number } }>(
            `${this.apiUrl}/v3/auth/users/${userId}/mfa`,
            { headers: this.authHeaders }
        );
    }

    /** The shared lists of people of this account, or only the one a project uses. */
    listDirectories(projectId?: string): Observable<AuthDirectory[]> {
        return this._http
            .get<{ data: AuthDirectory[] }>(`${this.apiUrl}/v3/auth/directories`, {
                params: projectId ? { project: projectId } : {},
                headers: this.authHeaders,
            })
            .pipe(map((res) => res?.data ?? []));
    }

    createDirectory(name: string, projectId: string): Observable<AuthDirectory> {
        return this._http
            .post<{ data: AuthDirectory }>(
                `${this.apiUrl}/v3/auth/directories`,
                { name, project: projectId },
                { headers: this.authHeaders }
            )
            .pipe(map((res) => res.data));
    }

    deleteDirectory(directoryId: string): Observable<unknown> {
        return this._http.delete(`${this.apiUrl}/v3/auth/directories/${directoryId}`, { headers: this.authHeaders });
    }

    previewDirectoryAdd(directoryId: string, projectId: string): Observable<AuthDirectoryAddPreview> {
        return this._http
            .get<{ data: AuthDirectoryAddPreview }>(`${this._directoryProject(directoryId, projectId)}/add-preview`, {
                headers: this.authHeaders,
            })
            .pipe(map((res) => res.data));
    }

    addToDirectory(directoryId: string, projectId: string): Observable<AuthDirectory> {
        return this._http
            .post<{ data: AuthDirectory }>(this._directoryProject(directoryId, projectId), {}, { headers: this.authHeaders })
            .pipe(map((res) => res.data));
    }

    previewDirectoryRemove(directoryId: string, projectId: string): Observable<AuthDirectoryRemovePreview> {
        return this._http
            .get<{ data: AuthDirectoryRemovePreview }>(
                `${this._directoryProject(directoryId, projectId)}/remove-preview`,
                { headers: this.authHeaders }
            )
            .pipe(map((res) => res.data));
    }

    removeFromDirectory(directoryId: string, projectId: string): Observable<unknown> {
        return this._http.delete(this._directoryProject(directoryId, projectId), { headers: this.authHeaders });
    }

    private _directoryProject(directoryId: string, projectId: string): string {
        return `${this.apiUrl}/v3/auth/directories/${directoryId}/projects/${projectId}`;
    }

    listAuthSessions(
        projectId: string,
        page = 1,
        perPage = 20,
        filters: { authUser?: string; status?: string; sort?: string } = {}
    ): Observable<PaginatedResponse<AuthSessionRow>> {
        const params: Record<string, string> = {
            project: projectId,
            page: String(page),
            perPage: String(perPage),
            sort: filters.sort?.trim() || '-createdAt',
        };
        if (filters.authUser) params['authUser'] = filters.authUser;
        if (filters.status && filters.status !== 'all') params['status'] = filters.status;
        return this._http.get<PaginatedResponse<AuthSessionRow>>(`${this.apiUrl}/v3/auth/sessions`, {
            params,
            headers: this.authHeaders,
        });
    }

    revokeAuthSession(sessionId: string, reason = 'admin_revoked'): Observable<{ data: AuthSessionRow }> {
        return this._http.post<{ data: AuthSessionRow }>(
            `${this.apiUrl}/v3/auth/sessions/${sessionId}/revoke`,
            { reason },
            { headers: this.authHeaders }
        );
    }

    revokeAllAuthSessions(payload: { authUser?: string; project?: string; reason?: string }): Observable<{ data: { revokedCount: number } }> {
        return this._http.post<{ data: { revokedCount: number } }>(
            `${this.apiUrl}/v3/auth/sessions/revoke-all`,
            payload,
            { headers: this.authHeaders }
        );
    }

    listPasskeys(
        projectId: string,
        page = 1,
        perPage = 20,
        filters: { authUser?: string; status?: string } = {}
    ): Observable<PaginatedResponse<PasskeyCredentialRow>> {
        const params: Record<string, string> = {
            project: projectId,
            page: String(page),
            perPage: String(perPage),
        };
        if (filters.authUser) params['authUser'] = filters.authUser;
        if (filters.status) params['status'] = filters.status;
        return this._http.get<PaginatedResponse<PasskeyCredentialRow>>(`${this.apiUrl}/v3/passkeys`, {
            params,
            headers: this.authHeaders,
        });
    }

    revokePasskey(passkeyId: string): Observable<{ data: PasskeyCredentialRow }> {
        return this._http.delete<{ data: PasskeyCredentialRow }>(`${this.apiUrl}/v3/passkeys/${passkeyId}`, {
            headers: this.authHeaders,
        });
    }

    getOidcClientConfig(projectFlowId: string): Observable<{ data: SmartAccessOidcClientConfig }> {
        return this._http.get<{ data: SmartAccessOidcClientConfig }>(
            `${this.apiUrl}/v3/oidc/clients/${projectFlowId}`,
            { headers: this.authHeaders }
        );
    }

    updateOidcClientConfig(
        projectFlowId: string,
        payload: Record<string, unknown>
    ): Observable<{ data: SmartAccessOidcClientConfig }> {
        return this._http.put<{ data: SmartAccessOidcClientConfig }>(
            `${this.apiUrl}/v3/oidc/clients/${projectFlowId}`,
            payload,
            { headers: this.authHeaders }
        );
    }

    rotateOidcClientSecret(
        projectFlowId: string
    ): Observable<{ data: { clientId: string; clientSecret: string; clientSecretPreview: string } }> {
        return this._http.post<{ data: { clientId: string; clientSecret: string; clientSecretPreview: string } }>(
            `${this.apiUrl}/v3/oidc/clients/${projectFlowId}/rotate-secret`,
            {},
            { headers: this.authHeaders }
        );
    }

    getWebhookSigningConfig(projectFlowId: string): Observable<{ data: SmartAccessWebhookSigningConfig }> {
        return this._http.get<{ data: SmartAccessWebhookSigningConfig }>(
            `${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/signing`,
            { headers: this.authHeaders }
        );
    }

    rotateWebhookSigningSecret(
        projectFlowId: string
    ): Observable<{ data: { projectFlowId: string; hasSigningSecret: boolean; signingSecret: string; signingSecretPreview: string } }> {
        return this._http.post<{
            data: { projectFlowId: string; hasSigningSecret: boolean; signingSecret: string; signingSecretPreview: string };
        }>(`${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/signing/rotate`, {}, { headers: this.authHeaders });
    }

    sendTestAuthWebhook(projectFlowId: string): Observable<{ data: SmartAccessWebhookTestResult }> {
        return this._http.post<{ data: SmartAccessWebhookTestResult }>(
            `${this.apiUrl}/v3/auth/webhooks/${projectFlowId}/test`,
            {},
            { headers: this.authHeaders }
        );
    }

    listAccountWebhooks(): Observable<SmartAccessWebhookOption[]> {
        return this._http
            .get<{ data: SmartAccessWebhookOption[] }>(`${this.apiUrl}/v2/webhooks`, {
                params: {
                    where_isActive: 'true',
                    populates: ['projectFlow.project'],
                    populateSelects: '{"project":"name","projectFlow":"project name type"}',
                },
                headers: this.authHeaders,
            })
            .pipe(map((res) => (Array.isArray(res?.data) ? res.data : [])));
    }

    createWebhook(payload: {
        name: string;
        url: string;
        flowId?: string;
    }): Observable<{ data: SmartAccessWebhookOption }> {
        return this._http.post<{ data: SmartAccessWebhookOption }>(
            `${this.apiUrl}/v2/webhooks`,
            {
                name: payload.name,
                url: payload.url,
                isActive: true,
                ...(payload.flowId ? { link: [payload.flowId] } : {}),
            },
            { headers: this.authHeaders }
        );
    }

    updateWebhookEndpoint(
        webhookId: string,
        payload: { url: string; name?: string }
    ): Observable<{ data: SmartAccessWebhookOption }> {
        return this._http.put<{ data: SmartAccessWebhookOption }>(
            `${this.apiUrl}/v2/webhooks/${webhookId}`,
            {
                url: payload.url,
                ...(payload.name ? { name: payload.name } : {}),
                isActive: true,
            },
            { headers: this.authHeaders }
        );
    }

    linkFlowIntegrations(
        flowId: string,
        payload: { webhook?: string | null; redirectUrl?: string }
    ): Observable<{ data: AccessProjectFlow }> {
        const integrations: Record<string, unknown> = {};
        const body: Record<string, unknown> = {};
        if (payload.webhook !== undefined) {
            integrations['webhook'] = payload.webhook;
            body['webhook'] = payload.webhook;
        }
        if (payload.redirectUrl !== undefined) {
            integrations['redirectUrl'] = payload.redirectUrl;
        }
        body['integrations'] = integrations;
        return this.updateProjectFlow(flowId, body);
    }

    testWebhookUrlPreflight(
        url: string
    ): Observable<{ data: { status: string; statusCode?: number; message?: string } }> {
        return this._http.post<{ data: { status: string; statusCode?: number; message?: string } }>(
            `${this.apiUrl}/v2/webhooks/test`,
            { url },
            { headers: this.authHeaders }
        );
    }

    getAuthProtectionConfig(projectFlowId: string): Observable<{ data: SmartAccessAuthProtectionConfig }> {
        return this._http.get<{ data: SmartAccessAuthProtectionConfig }>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}`,
            { headers: this.authHeaders }
        );
    }

    updateAuthProtectionConfig(
        projectFlowId: string,
        payload: Record<string, unknown>
    ): Observable<{ data: SmartAccessAuthProtectionConfig }> {
        return this._http.put<{ data: SmartAccessAuthProtectionConfig }>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}`,
            payload,
            { headers: this.authHeaders }
        );
    }

    setAttackMode(
        projectFlowId: string,
        payload: { enabled: boolean; durationHours?: number }
    ): Observable<{ data: SmartAccessAuthProtectionConfig }> {
        return this._http.post<{ data: SmartAccessAuthProtectionConfig }>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}/attack-mode`,
            payload,
            { headers: this.authHeaders }
        );
    }

    listAuthDevices(projectFlowId: string, page = 1, perPage = 10): Observable<PaginatedResponse<AuthDeviceRow>> {
        return this._http.get<PaginatedResponse<AuthDeviceRow>>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices`,
            {
                params: { page: String(page), perPage: String(perPage) },
                headers: this.authHeaders,
            }
        );
    }

    blockAuthDevice(projectFlowId: string, deviceId: string, reason = 'operator_blocked'): Observable<{ data: AuthDeviceRow }> {
        return this._http.post<{ data: AuthDeviceRow }>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices/${deviceId}/block`,
            { reason },
            { headers: this.authHeaders }
        );
    }

    unblockAuthDevice(projectFlowId: string, deviceId: string): Observable<{ data: AuthDeviceRow }> {
        return this._http.post<{ data: AuthDeviceRow }>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}/devices/${deviceId}/unblock`,
            {},
            { headers: this.authHeaders }
        );
    }

    listAuthRiskEvents(
        projectFlowId: string,
        page = 1,
        perPage = 50,
        decision?: string
    ): Observable<PaginatedResponse<AuthRiskEventRow>> {
        const params: Record<string, string> = {
            page: String(page),
            perPage: String(perPage),
        };
        if (decision && decision !== 'all') params['decision'] = decision;
        return this._http.get<PaginatedResponse<AuthRiskEventRow>>(
            `${this.apiUrl}/v3/auth/protection/${projectFlowId}/events`,
            {
                params,
                headers: this.authHeaders,
            }
        );
    }

    createStepUpChallenge(payload: CreateStepUpChallengePayload): Observable<{ data: StepUpChallengeResponse }> {
        return this._http.post<{ data: StepUpChallengeResponse }>(`${this.apiUrl}/v3/auth/step-up`, payload, {
            headers: this.authHeaders,
        });
    }

    getStepUpChallenge(challengeId: string): Observable<{ data: StepUpChallengeResponse }> {
        return this._http.get<{ data: StepUpChallengeResponse }>(
            `${this.apiUrl}/v3/auth/step-up/${encodeURIComponent(challengeId)}`,
            { headers: this.authHeaders }
        );
    }

    verifyStepUpProof(payload: VerifyStepUpProofPayload): Observable<{ data: VerifyStepUpProofResponse }> {
        return this._http.post<{ data: VerifyStepUpProofResponse }>(
            `${this.apiUrl}/v3/auth/step-up/verify`,
            payload,
            { headers: this.authHeaders }
        );
    }

    getAuthUsageSummary(projectId: string): Observable<{ data: SmartAccessUsageSummary }> {
        return this._http.get<{ data: SmartAccessUsageSummary }>(`${this.apiUrl}/v3/auth/usage`, {
            params: { project: projectId },
            headers: this.authHeaders,
        });
    }

    setSandboxMode(enabled: boolean): Observable<{ data: { clientId: string; sandboxMode: boolean } }> {
        return this._http.post<{ data: { clientId: string; sandboxMode: boolean } }>(
            `${this.apiUrl}/v3/auth/usage/sandbox-mode`,
            { enabled },
            { headers: this.authHeaders }
        );
    }

    private _fetchStaffProjectIds(staffId: string): Observable<string[]> {
        return this._http
            .get<PaginatedResponse<ProjectMemberLookupRow>>(`${this.apiUrl}/v2/project-members`, {
                params: { sort: '-createdAt', where_staff: staffId },
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => [...new Set((res?.data ?? []).map((r) => r.project).filter(Boolean))]),
                catchError((err) => {
                    console.error('Error loading project members:', err);
                    return throwError(() => err);
                })
            );
    }

    private _getProjectsByIds(ids: string[], team?: string): Observable<AccessProject[]> {
        const params: Record<string, string | string[]> = { ...STAFF_LIST_PARAMS, in__id: ids };
        if (team) params['team'] = team;
        return this._http
            .get<{ data: AccessProject[] }>(`${this.apiUrl}/v2/projects`, { params, headers: this.authHeaders })
            .pipe(
                map((res) => (res?.data ?? []).filter(projectHasLoginFlow)),
                catchError((err) => {
                    console.error('Error loading Smart Access projects (staff):', err);
                    return throwError(() => err);
                })
            );
    }

    private _getProjectsClient(team?: string): Observable<AccessProject[]> {
        const params: Record<string, string | string[]> = { ...CLIENT_LIST_PARAMS };
        if (team) params['team'] = team;
        return this._http
            .get<{ data: AccessProject[] }>(`${this.apiUrl}/v2/projects`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => (res?.data ?? []).filter(projectHasLoginFlow)),
                catchError((err) => {
                    console.error('Error loading Smart Access projects:', err);
                    return throwError(() => err);
                })
            );
    }
}
