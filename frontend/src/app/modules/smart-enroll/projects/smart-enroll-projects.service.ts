import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, catchError, map, of, shareReplay, switchMap, tap, throwError } from 'rxjs';
import type { ClientSettingsOverrideSnapshot } from 'app/core/client-settings/override-conditions';
import { StaffPermissionService } from 'app/core/permissions';
import { projectHasOnboardingFlow } from './onboarding-flow.util';
import { RECORDS_LIST_POPULATE_SELECTS } from './project-records/project-records.util';
import type {
    AppRegistrationDetail,
    AppRegistrationFunnel,
    AppRegistrationListFilters,
    AppRegistrationRow,
    EnrollProject,
    EnrollProjectFlow,
    EnrollProjectMember,
    EnrollStaffRef,
    PaginatedResponse,
    ProjectMemberLookupRow,
    ResolvableAppRegistrationStatus,
} from './smart-enroll-projects.types';
import { openableProject } from 'app/core/projects/openable-project.util';

/** Matches client-panel project-record getRecord() onboarding populates */
export const APP_REGISTRATION_DETAIL_POPULATES: string[] = [
    'emailValidation',
    'phoneValidation',
    'biometricValidation',
    'biometricValidation.face',
    'informationValidation',
    'consentSession',
    'documentFace',
    'documentValidation',
    'documentValidation.documentLiveness',
    'compareFaceVerification',
    'face',
    'person',
    'projectFlow',
    'failedDocumentValidations',
    'failedBiometricValidations.face',
    'manualReviewLog.reviewedByClient',
    'manualReviewLog.reviewedByStaff',
];

/** Where a restarted sign-up starts again. */
export type RestartStep = 'document' | 'liveness';

export interface DocumentTypeOption {
    _id?: string;
    name: string;
    code: string;
    country: string;
    category?: string;
}

export interface DocumentTypeSuggestion {
    code: string | null;
    name: string | null;
    country: string | null;
    category?: string | null;
    confidence?: number;
    source?: string;
}

const CLIENT_LIST_PARAMS: Record<string, string | string[]> = {
    with: ['projectFlows'],
    sort: '-updatedAt',
    wherenot_target: 'business',
    populates: ['projectMembers', 'projectMembers.staff', 'client'],
    select: '_id name target client team visibility projectFlows branding projectMembers demoMode demoOTP version currentStep lastStep status updatedAt createdAt',
};

const STAFF_LIST_PARAMS: Record<string, string | string[]> = {
    with: ['projectFlows'],
    wherenot_target: 'business',
    populates: ['projectMembers', 'projectMembers.staff'],
    select: '_id name target client team visibility projectFlows branding projectMembers demoMode demoOTP version currentStep lastStep status updatedAt createdAt',
};

@Injectable({ providedIn: 'root' })
export class SmartEnrollProjectsService {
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

    private _plansCache: { data: unknown[]; expiresAt: number } | null = null;
    private _plansInFlight$: Observable<{ data: unknown[] }> | null = null;
    private _settingsCache: { data?: ClientSettingsOverrideSnapshot; expiresAt: number } | null = null;
    private _settingsInFlight$: Observable<{ data?: ClientSettingsOverrideSnapshot }> | null = null;

    /**
     * Active Smart Enroll subscriptions for the current client (non-staff gate).
     * Mirrors client-panel getClientEnrollPlan query. Cached for 60s.
     */
    getActiveSmartEnrollPlans(force = false): Observable<{ data: unknown[] }> {
        if (!force && this._plansCache && Date.now() < this._plansCache.expiresAt) {
            return of({ data: this._plansCache.data });
        }
        if (!force && this._plansInFlight$) {
            return this._plansInFlight$;
        }

        const params: Record<string, string | string[]> = {
            sort: 'startDate',
            where_status: 'active',
            populates: ['plan'],
        };
        const request$ = this._http
            .get<{ data: unknown[] }>(`${this.apiUrl}/v2/client-smart-enroll-plans`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                tap((res) => {
                    this._plansCache = {
                        data: res?.data ?? [],
                        expiresAt: Date.now() + 60_000,
                    };
                    this._plansInFlight$ = null;
                }),
                catchError((err) => {
                    this._plansInFlight$ = null;
                    console.error('Error loading client smart enroll plans:', err);
                    return throwError(() => err);
                }),
                shareReplay({ bufferSize: 1, refCount: false })
            );

        this._plansInFlight$ = request$;
        return request$;
    }

    /** Client settings for subscription override checks (JWT-scoped). Cached for 60s. */
    getClientSettings(force = false): Observable<{ data?: ClientSettingsOverrideSnapshot }> {
        if (!force && this._settingsCache && Date.now() < this._settingsCache.expiresAt) {
            return of({ data: this._settingsCache.data });
        }
        if (!force && this._settingsInFlight$) {
            return this._settingsInFlight$;
        }

        const request$ = this._http
            .get<{ data?: ClientSettingsOverrideSnapshot }>(`${this.apiUrl}/v2/client-settings`, {
                params: { findOne: 'true' },
                headers: this.authHeaders,
            })
            .pipe(
                tap((res) => {
                    this._settingsCache = {
                        data: res?.data,
                        expiresAt: Date.now() + 60_000,
                    };
                    this._settingsInFlight$ = null;
                }),
                catchError((err) => {
                    this._settingsInFlight$ = null;
                    console.error('Error loading client settings:', err);
                    return throwError(() => err);
                }),
                shareReplay({ bufferSize: 1, refCount: false })
            );

        this._settingsInFlight$ = request$;
        return request$;
    }

    listProjects(team?: string): Observable<EnrollProject[]> {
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

    /** Idempotently creates or restores the unified SmartEnroll + HumanID demo project (12 sample enrollments). */
    seedDemoProject(): Observable<{ created: boolean; projectId: string; projectName: string }> {
        return this._http
            .post<{ data: { created: boolean; projectId: string; projectName: string } }>(
                `${this.apiUrl}/v3/projects/demo/seed`,
                {},
                { headers: this.authHeaders }
            )
            .pipe(map((res) => res.data));
    }

    getProject(id: string): Observable<EnrollProject | null> {
        const params: Record<string, string | string[]> = {
            with: ['projectFlows'],
            populates: ['client', 'projectMembers', 'projectMembers.staff'],
        };
        return this._http
            .get<{ data: EnrollProject }>(`${this.apiUrl}/v2/projects/${id}`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => openableProject(res?.data)),
                catchError((err) => {
                    console.error('Error loading project:', err);
                    return throwError(() => err);
                })
            );
    }

    getAppRegistration(recordId: string): Observable<AppRegistrationDetail | null> {
        const params: Record<string, string | string[]> = {
            populates: APP_REGISTRATION_DETAIL_POPULATES,
        };
        return this._http
            .get<{ data: AppRegistrationDetail }>(`${this.apiUrl}/v2/app-registrations/${recordId}`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => res?.data ?? null),
                catchError((err) => {
                    console.error('Error loading app registration:', err);
                    return throwError(() => err);
                })
            );
    }

    deleteAppRegistration(id: string): Observable<unknown> {
        return this._http
            .delete(`${this.apiUrl}/v2/app-registrations/${id}`, { headers: this.authHeaders })
            .pipe(
                catchError((err) => {
                    console.error('Error deleting app registration:', err);
                    return throwError(() => err);
                })
            );
    }

    deleteProject(id: string): Observable<unknown> {
        return this._http
            .delete(`${this.apiUrl}/v2/projects/${encodeURIComponent(id)}`, {
                headers: this.authHeaders,
            })
            .pipe(
                catchError((err) => {
                    console.error('Error deleting Smart Enroll project:', err);
                    return throwError(() => err);
                })
            );
    }

    deleteAppLogin(id: string): Observable<unknown> {
        return this._http
            .delete(`${this.apiUrl}/v2/app-logins/${id}`, { headers: this.authHeaders })
            .pipe(
                catchError((err) => {
                    console.error('Error deleting app login:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Build a clean, filesystem-safe PDF filename from the user's full name.
     * Falls back to `enrollment-<id>.pdf` when no usable name is available.
     */
    buildEnrollmentPdfFilename(fullName: string | null | undefined, id: string): string {
        const fallback = `enrollment-${id}.pdf`;
        const raw = typeof fullName === 'string' ? fullName.trim() : '';
        if (!raw) return fallback;

        const normalized = raw
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^A-Za-z0-9\s]+/g, ' ')
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join('_')
            .slice(0, 80)
            .replace(/^_+|_+$/g, '');

        return normalized ? `${normalized}.pdf` : fallback;
    }

    /**
     * Download the CV-style enrollment summary as a PDF Blob (and the suggested filename).
     * Parses `Content-Disposition` when exposed by the server and falls back to the user's full name.
     */
    exportAppRegistrationCV(
        id: string,
        language?: string,
        fallbackName?: string | null
    ): Observable<{ blob: Blob; filename: string }> {
        return this._http
            .post(
                `${this.apiUrl}/v2/app-registrations/${id}/export-cv`,
                language ? { language } : {},
                {
                    headers: {
                        ...this.authHeaders,
                        Accept: 'application/pdf',
                    },
                    observe: 'response',
                    responseType: 'blob',
                }
            )
            .pipe(
                map((res) => {
                    const disposition = res.headers.get('Content-Disposition') || '';
                    const utf8Match = /filename\*=UTF-8''([^;]+)/i.exec(disposition);
                    const asciiMatch = /filename="?([^";]+)"?/i.exec(disposition);
                    const headerFilename = utf8Match?.[1]
                        ? decodeURIComponent(utf8Match[1].trim())
                        : asciiMatch?.[1]?.trim();
                    const legacyDefault = `enrollment-${id}.pdf`;
                    const nameBasedFilename = this.buildEnrollmentPdfFilename(fallbackName, id);
                    const filename =
                        headerFilename && headerFilename !== legacyDefault
                            ? headerFilename
                            : nameBasedFilename;
                    return { blob: res.body as Blob, filename };
                }),
                catchError((err) => {
                    console.error('Error exporting app registration CV:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Email the CV PDF via Mailgun. Recipients default server-side to the registration email.
     */
    emailAppRegistrationCV(
        id: string,
        payload: { recipients?: string[]; language?: string; subject?: string } = {}
    ): Observable<{ data: { sent: boolean; messageId: string | null; recipients: string[] } }> {
        return this._http
            .post<{ data: { sent: boolean; messageId: string | null; recipients: string[] } }>(
                `${this.apiUrl}/v2/app-registrations/${id}/export-cv/email`,
                payload,
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error emailing app registration CV:', err);
                    return throwError(() => err);
                })
            );
    }

    resendAppRegistrationLink(
        id: string,
        sendEmail: boolean
    ): Observable<{ data: { link: string } }> {
        return this._http
            .post<{ data: { link: string } }>(
                `${this.apiUrl}/v2/app-registrations/${id}/resend-link`,
                { sendEmail: sendEmail ? 'true' : 'false' },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error resending app registration link:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Opens a sign-up again so that the person takes new photos. `document` clears the ID and the
     * selfie, `liveness` only the selfie. The person still needs the link: see
     * resendAppRegistrationLink().
     */
    restartAppRegistration(id: string, step: RestartStep): Observable<{ data: AppRegistrationDetail }> {
        return this._http
            .post<{ data: AppRegistrationDetail }>(
                `${this.apiUrl}/v2/app-registrations/restart/${id}`,
                { step },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error restarting app registration:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Manually resolve/override an enrollment's status (Completed / Completed without KYC / Failed,
     * or any other AppRegistration status for corrections). Reuses the backend's `adminOverride` sync
     * step, which fires the same customer webhook as a natural completion and records a
     * `manualReviewLog` audit entry (reviewer, previous/new status, optional note).
     */
    overrideAppRegistrationStatus(
        id: string,
        status: ResolvableAppRegistrationStatus,
        note?: string
    ): Observable<{ data: AppRegistrationDetail }> {
        return this._http
            .put<{ data: AppRegistrationDetail }>(
                `${this.apiUrl}/v2/app-registrations/${id}/sync`,
                { step: 'adminOverride', status, ...(note?.trim() ? { note: note.trim() } : {}) },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error overriding app registration status:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Re-run the government name lookup on a document validation. `force` bypasses the
     * `imageValidated` short-circuit, so a record skipped under older routing is re-scored.
     */
    /**
     * Re-run the selfie/document face compare, optionally with a portrait the reviewer cropped out
     * of the stored scan. That crop is what recovers a record whose compare never ran because the
     * onboarding client never sent one.
     */
    rerunCompare(appRegistrationId: string, documentFace?: string): Observable<{ data: unknown }> {
        return this._http
            .post<{ data: unknown }>(
                `${this.apiUrl}/v2/app-registrations/${appRegistrationId}/rerun-compare`,
                documentFace ? { documentFace } : {},
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error re-running face compare:', err);
                    return throwError(() => err);
                })
            );
    }

    rerunNameValidation(documentValidationId: string): Observable<{ data: unknown }> {
        return this._http
            .put<{ data: unknown }>(
                `${this.apiUrl}/v2/document-validations/${documentValidationId}/validate`,
                { force: true },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error re-running name validation:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Record a reviewer verdict on the names when no registry can score them (licenses,
     * passports, unmapped types) or the lookup keeps failing. Leaves the enrollment status alone —
     * that stays with overrideAppRegistrationStatus().
     */
    listDocumentTypes(): Observable<DocumentTypeOption[]> {
        return this._http
            .get<{ data: DocumentTypeOption[] }>(`${this.apiUrl}/v2/document-types`, {
                params: { where_status: 'active', limit: '200' },
                headers: this.authHeaders,
            })
            .pipe(
                map((response) => (Array.isArray(response.data) ? response.data : [])),
                catchError((err) => {
                    console.error('Error listing document types:', err);
                    return throwError(() => err);
                })
            );
    }

    setDocumentType(documentValidationId: string, documentType: string): Observable<{ data: unknown }> {
        return this._http
            .put<{ data: unknown }>(
                `${this.apiUrl}/v2/document-validations/${documentValidationId}/document-type`,
                { documentType },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error setting document type:', err);
                    return throwError(() => err);
                })
            );
    }

    detectDocumentType(documentValidationId: string): Observable<DocumentTypeSuggestion> {
        return this._http
            .post<{ data: DocumentTypeSuggestion }>(
                `${this.apiUrl}/v2/document-validations/${documentValidationId}/detect-document-type`,
                {},
                { headers: this.authHeaders }
            )
            .pipe(
                map((response) => response.data),
                catchError((err) => {
                    console.error('Error detecting document type:', err);
                    return throwError(() => err);
                })
            );
    }

    reviewDocumentNames(
        documentValidationId: string,
        decision: 'match' | 'mismatch',
        note?: string
    ): Observable<{ data: unknown }> {
        return this._http
            .put<{ data: unknown }>(
                `${this.apiUrl}/v2/document-validations/${documentValidationId}/manual-name-review`,
                { decision, ...(note?.trim() ? { note: note.trim() } : {}) },
                { headers: this.authHeaders }
            )
            .pipe(
                catchError((err) => {
                    console.error('Error saving manual name review:', err);
                    return throwError(() => err);
                })
            );
    }

    listAppRegistrations(
        projectId: string,
        page: number,
        pageSize: number,
        filters: AppRegistrationListFilters = {}
    ): Observable<PaginatedResponse<AppRegistrationRow>> {
        const params: Record<string, string | string[]> = {
            page: String(page),
            perPage: String(pageSize),
            sort: filters.sort?.trim() || '-createdAt',
            where_project: projectId,
            populates: [
                'emailValidation',
                'phoneValidation',
                'biometricValidation',
                'biometricValidation.face',
                'face',
                'informationValidation',
                'compareFaceVerification',
                ...Object.keys(RECORDS_LIST_POPULATE_SELECTS),
            ],
            populateSelects: JSON.stringify(RECORDS_LIST_POPULATE_SELECTS),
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

        const currentStep = filters.currentStep?.trim();
        if (currentStep && currentStep !== 'all') {
            params.where_currentStep = currentStep;
        }

        if (filters.createdFrom) params.whereGTE_createdAt = filters.createdFrom;
        if (filters.createdTo) params.whereLTE_createdAt = filters.createdTo;
        if (filters.humanIdOnly) params.humanIdOnly = 'true';
        if (filters.flaggedOnly) params.flaggedOnly = 'true';

        return this._http
            .get<PaginatedResponse<AppRegistrationRow>>(`${this.apiUrl}/v2/app-registrations`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                catchError((err) => {
                    console.error('Error loading app registrations:', err);
                    return throwError(() => err);
                })
            );
    }

    /**
     * Where the project's registrations are stalling, over its whole history.
     *
     * Opt-in on the backend, so nothing else that reads statistics pays for the aggregations.
     */
    getProjectFunnel(projectId: string): Observable<AppRegistrationFunnel | null> {
        return this._http
            .get<{ data?: { funnel?: AppRegistrationFunnel } }>(`${this.apiUrl}/v2/app-registrations/statistics`, {
                params: { project: projectId, funnel: 'true' },
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => res?.data?.funnel ?? null),
                catchError((err) => {
                    console.error('Error loading app registration funnel:', err);
                    return of(null);
                })
            );
    }

    updateProject(id: string, payload: Record<string, unknown>): Observable<{ data: EnrollProject }> {
        return this._http
            .put<{ data: EnrollProject }>(
                `${this.apiUrl}/v3/projects/${id}`,
                payload,
                { headers: this.authHeaders }
            )
            .pipe(catchError((err) => throwError(() => err)));
    }

    updateProjectFlow(flowId: string, payload: Record<string, unknown>): Observable<{ data: EnrollProjectFlow }> {
        return this._http.put<{ data: EnrollProjectFlow }>(
            `${this.apiUrl}/v3/project-flows/${flowId}`,
            payload,
            { headers: this.authHeaders }
        );
    }

    sendTestEmail(flowId: string, payload: { email: string; language?: string; emailTemplate?: Record<string, unknown> }): Observable<{ data: { sent: boolean } }> {
        return this._http.post<{ data: { sent: boolean } }>(
            `${this.apiUrl}/v2/project-flows/${flowId}/test-email`,
            payload,
            { headers: this.authHeaders }
        );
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

    postProjectMember(payload: {
        client: string;
        project: string;
        role: string;
        staff: string;
    }): Observable<unknown> {
        return this._http.post(`${this.apiUrl}/v2/project-members`, payload, {
            headers: this.authHeaders,
        });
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

    private _fetchStaffProjectIds(staffId: string): Observable<string[]> {
        return this._http
            .get<PaginatedResponse<ProjectMemberLookupRow>>(`${this.apiUrl}/v2/project-members`, {
                params: {
                    sort: '-createdAt',
                    where_staff: staffId,
                },
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => {
                    const rows = res?.data ?? [];
                    return [...new Set(rows.map((r) => r.project).filter(Boolean))];
                }),
                catchError((err) => {
                    console.error('Error loading project members:', err);
                    return throwError(() => err);
                })
            );
    }

    private _getProjectsByIds(ids: string[], team?: string): Observable<EnrollProject[]> {
        const params: Record<string, string | string[]> = {
            ...STAFF_LIST_PARAMS,
            in__id: ids,
        };
        if (team) params['team'] = team;
        return this._http
            .get<{ data: EnrollProject[] }>(`${this.apiUrl}/v2/projects`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => (res?.data ?? []).filter(projectHasOnboardingFlow)),
                catchError((err) => {
                    console.error('Error loading projects (staff):', err);
                    return throwError(() => err);
                })
            );
    }

    private _getProjectsClient(team?: string): Observable<EnrollProject[]> {
        const params: Record<string, string | string[]> = { ...CLIENT_LIST_PARAMS };
        if (team) params['team'] = team;
        return this._http
            .get<{ data: EnrollProject[] }>(`${this.apiUrl}/v2/projects`, {
                params,
                headers: this.authHeaders,
            })
            .pipe(
                map((res) => (res?.data ?? []).filter(projectHasOnboardingFlow)),
                catchError((err) => {
                    console.error('Error loading projects:', err);
                    return throwError(() => err);
                })
            );
    }
}
