import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, catchError, map, throwError } from 'rxjs';
import type {
    BusinessProject,
    BusinessProjectFlow,
    BusinessRegistrationDossier,
    CompanyReviewData,
    OfficialRegistryScreeningResult,
    RegistryCheckStatus,
    RequestedPaper,
} from './smart-business.types';
import { openableProject } from 'app/core/projects/openable-project.util';

@Injectable({ providedIn: 'root' })
export class SmartBusinessService {
    private _http: HttpClient;

    constructor(http?: HttpClient) {
        this._http = http || (inject(HttpClient, { optional: true }) as any);
    }

    private get apiUrl(): string {
        return environment.apiUrl;
    }

    private get v2Url(): string {
        return `${this.apiUrl}/v2`;
    }

    private get v3Url(): string {
        return `${this.apiUrl}/v3`;
    }

    private get authHeaders(): Record<string, string> {
        const token = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    listProjects(team?: string): Observable<BusinessProject[]> {
        const params: Record<string, string | string[]> = {
            with: ['projectFlows'],
            sort: '-updatedAt',
            populates: ['projectMembers', 'client'],
            // Only this list shows the KYB demo project. The API creates it on the first visit.
            includeKybDemo: 'true',
        };
        if (team) params['team'] = team;
        return this._http
            .get<{ data: BusinessProject[] }>(`${this.v3Url}/projects`, {
                headers: this.authHeaders,
                params,
            })
            .pipe(
                map((res) => {
                    const all = res?.data ?? [];
                    return all.filter((p) => p.target === 'business' || p.projectFlows?.some((f) => f.target === 'business'));
                }),
                catchError((err) => throwError(() => err))
            );
    }

    getProject(id: string): Observable<BusinessProject | null> {
        return this._http
            .get<{ data: BusinessProject }>(`${this.v3Url}/projects/${id}`, {
                headers: this.authHeaders,
                params: {
                    populates: ['projectFlows', 'projectMembers'],
                    projectFlowType: 'onboarding',
                },
            })
            .pipe(
                map((res) => openableProject(res?.data)),
                catchError((err) => throwError(() => err))
            );
    }

    createProject(payload: Partial<BusinessProject>): Observable<{ data: BusinessProject }> {
        return this._http.post<{ data: BusinessProject }>(`${this.v3Url}/projects`, payload, {
            headers: this.authHeaders,
        });
    }

    updateProject(id: string, payload: Partial<BusinessProject>): Observable<{ data: BusinessProject }> {
        return this._http.put<{ data: BusinessProject }>(`${this.v3Url}/projects/${id}`, payload, {
            headers: this.authHeaders,
        });
    }

    updateProjectFlow(flowId: string, payload: Partial<BusinessProjectFlow>): Observable<{ data: BusinessProjectFlow }> {
        return this._http.put<{ data: BusinessProjectFlow }>(`${this.v3Url}/project-flows/${flowId}`, payload, {
            headers: this.authHeaders,
        });
    }

    getCompanyRecords(projectId: string): Observable<BusinessRegistrationDossier[]> {
        return this._http
            .get<{ data: any[] }>(
                `${this.v2Url}/business-registrations/project/${projectId}`,
                {
                    headers: this.authHeaders,
                    params: { sort: '-updatedAt' },
                }
            )
            .pipe(
                map((res) => {
                    if (!Array.isArray(res?.data)) throw new Error('company_records_unreadable');

                    return res.data
                        .map((row) => this._normalizeDossier(row, projectId))
                        .sort((a, b) => {
                            const ta = new Date(a.updatedAt || a.createdAt || 0).getTime();
                            const tb = new Date(b.updatedAt || b.createdAt || 0).getTime();
                            return tb - ta;
                        });
                })
            );
    }

    getCompanyRecord(id: string): Observable<BusinessRegistrationDossier> {
        return this._http
            .get<{ data: any }>(`${this.v2Url}/business-registrations/${id}`, {
                headers: this.authHeaders,
            })
            .pipe(map((res) => this._normalizeDossier(res?.data ?? res)));
    }

    resendRepresentativeInvite(registrationId: string, repId: string): Observable<{ success: boolean; message: string }> {
        return this._http
            .post<{ success: boolean; message: string }>(
                `${this.v2Url}/business-registrations/${registrationId}/representatives/${repId}/dispatch-invite`,
                {},
                { headers: this.authHeaders }
            );
    }

    updateCompanyRecordStatus(
        registrationId: string,
        status: BusinessRegistrationDossier['status'],
        notes?: string
    ): Observable<{ data: BusinessRegistrationDossier }> {
        return this._http
            .patch<{ data: any }>(
                `${this.v2Url}/business-registrations/${registrationId}/status`,
                { status, notes },
                { headers: this.authHeaders }
            )
            .pipe(
                map((res) => ({
                    data: this._normalizeDossier(res?.data ?? { _id: registrationId, status, notes }),
                }))
            );
    }

    /** Asks again only for the checks that have no answer yet. The server charges the ones that answer. */
    askChecksAgain(registrationId: string): Observable<BusinessRegistrationDossier> {
        return this._http
            .post<{ data: any }>(`${this.v2Url}/business-registrations/${registrationId}/checks`, {}, { headers: this.authHeaders })
            .pipe(map((res) => this._normalizeDossier(res?.data ?? res)));
    }

    /** Asks the company for papers. It gets an email with a link, and its file opens again. */
    requestPapers(
        registrationId: string,
        papers: { category: string; documentType: string; reason: string }[]
    ): Observable<{ emailSent: boolean; requestedPapers: RequestedPaper[] }> {
        return this._http
            .post<{ data: any }>(
                `${this.v2Url}/business-registrations/${registrationId}/request-documents`,
                { requestedDocuments: papers },
                { headers: this.authHeaders }
            )
            .pipe(
                map((res) => ({
                    emailSent: Boolean(res?.data?.emailSent),
                    requestedPapers: this._requestedPapers(res?.data?.requestedDocuments),
                }))
            );
    }

    private _requestedPapers(raw: any): RequestedPaper[] {
        return (Array.isArray(raw) ? raw : []).map((one: any) => ({
            documentType: one?.documentType || '',
            isOpen: !one?.fulfilledAt,
            reason: one?.reason || '',
        }));
    }

    private _reviewOf(src: any): CompanyReviewData {
        const facts = src?.officialRegistryVerification?.registryData;
        const checks = src?.screening?.criminalData?.checks;
        const list = (value: any): any[] => (Array.isArray(value) ? value : []);

        return {
            checks: list(checks).map((one) => ({
                answer: one?.answer === 'hit' || one?.answer === 'clear' ? one.answer : 'noAnswer',
                at: one?.at || null,
                code: one?.code || '',
                kind: one?.kind === 'company' ? 'company' : 'person',
                name: one?.name || '',
            })),
            isSent: Boolean(src?.legalAttestation?.attested),
            log: list(src?.manualReviewLog).map((one) => ({
                action: one?.action || '',
                at: one?.createdAt || '',
                newStatus: one?.newStatus || '',
                note: one?.note || '',
            })),
            missingPapers: list(src?.missingDocumentNotes).map((one) => ({
                category: one?.category || '',
                documentType: one?.documentType || one?.category || '',
                reason: one?.reason || one?.note || '',
            })),
            registry:
                facts?.businessName || facts?.name
                    ? {
                          address: [facts.address, facts.city].filter((one: unknown) => one && typeof one === 'string').join(', '),
                          foundedOn: facts.foundedOn || '',
                          name: facts.businessName || facts.name,
                          representatives: list(facts.representatives)
                              .map((one) => one?.name)
                              .filter(Boolean),
                      }
                    : null,
            registryReason: src?.officialRegistryVerification?.details?.reason || '',
            registryAt: src?.officialRegistryVerification?.verifiedAt || null,
            requestedPapers: this._requestedPapers(src?.requestedDocuments),
            sentAt: src?.legalAttestation?.attestedAt || null,
        };
    }

    private _unansweredChecks(src: any): number {
        if (!src?.usesLiveChecks) return 0;

        const isRegistrySilent = src.officialRegistryVerification?.details?.reason === 'registry_did_not_answer';

        return (Number(src.screening?.criminalData?.unanswered) || 0) + (isRegistrySilent ? 1 : 0);
    }

    private _normalizeDossier(raw: any, fallbackProjectId = ''): BusinessRegistrationDossier {
        const src = raw?.businessRegistration ?? raw ?? {};
        const c = src?.company ?? src?.companyInfo ?? src?.businessDetails ?? {};
        const rawDocs = Array.isArray(src?.documents)
            ? src.documents
            : Array.isArray(src?.corporateDocuments)
              ? src.corporateDocuments
              : [];
        const rawMembers = Array.isArray(src?.representatives)
            ? src.representatives
            : Array.isArray(src?.companyMembers)
              ? src.companyMembers
              : [];

        const rawStatus = String(src?.status || 'IN_PROGRESS').toUpperCase();
        let status: BusinessRegistrationDossier['status'] = 'IN_PROGRESS';
        if (rawStatus === 'COMPLETED' || rawStatus === 'COMPLETED_WITHOUT_REPRESENTATIVES') {
            status = 'COMPLETED';
        } else if (rawStatus === 'NEEDS_MANUAL_REVIEW' || rawStatus === 'NEEDS_MANUAL_VERIFICATION' || rawStatus === 'SUBMITTED_PARTIAL') {
            status = 'NEEDS_MANUAL_REVIEW';
        } else if (rawStatus === 'REJECTED' || rawStatus === 'FAILED') {
            status = 'REJECTED';
        }

        const addrObj = typeof c?.address === 'object' && c?.address !== null ? c.address : null;
        const formattedAddress = addrObj
            ? [addrObj.street, addrObj.city, addrObj.state, addrObj.postalCode].filter(Boolean).join(', ')
            : c?.address || c?.addressLine1 || '';

        const regVerif = src?.officialRegistryVerification;
        const screening = src?.screening;
        const registryStatus: RegistryCheckStatus =
            regVerif?.status === 'VERIFIED'
                ? 'ACTIVE'
                : regVerif?.status === 'MISMATCH' || regVerif?.status === 'FAILED'
                  ? regVerif.status
                  : 'NOT_CHECKED';
        const sanctionsStatus =
            screening?.status === 'HIT' ? 'FLAGGED' : screening?.status === 'CLEAN' ? 'CLEAN' : 'NOT_CHECKED';
        const officialRegistryChecks: OfficialRegistryScreeningResult = src?.officialRegistryChecks ?? {
            dianStatus: registryStatus,
            ruesStatus: registryStatus,
            satStatus: null,
            sanctionsScreening: {
                ofacMatches: Number(screening?.redFlags) || 0,
                pepMatches: null,
                interpolMatches: 0,
                status: sanctionsStatus,
            },
            checkedAt: regVerif?.verifiedAt || screening?.screenedAt || null,
        };

        const riskAssessment = src?.riskAssessment ?? this._assessRisk(registryStatus, sanctionsStatus, screening?.redFlagsDetails);

        const basePortalUrl = (environment.kycBaseUrl || 'https://access.verifik.co').replace(/\/+$/, '');
        const resolvedProjectId =
            typeof src?.project === 'object' && src?.project?._id
                ? String(src.project._id)
                : String(src?.project || src?.projectId || fallbackProjectId);

        return {
            _id: String(src?._id || src?.registrationId || ''),
            projectId: resolvedProjectId,
            isDemo: src?.isDemo === true,
            status,
            company: {
                legalName: c?.legalName || '',
                commercialName: c?.commercialName || c?.tradeName || '',
                taxId: c?.taxId || '',
                checkDigit: c?.checkDigit !== undefined && c?.checkDigit !== null ? String(c.checkDigit) : '',
                country: c?.country || 'CO',
                entityType: c?.entityType || 'SAS',
                address: formattedAddress,
                city: c?.city || addrObj?.city || '',
                email: c?.email || '',
                phone: c?.phone || '',
                website: c?.website || '',
                incorporationDate: c?.incorporationDate || '',
            },
            documents: rawDocs.map((d: any) => {
                const rawUrl = String(d?.fileUrl || d?.url || '').trim();
                const safeUrl = rawUrl && !rawUrl.includes('%20') && rawUrl.includes(' ') ? encodeURI(rawUrl) : rawUrl;
                return {
                    _id: String(d?._id || ''),
                    category: d?.category || 'business_document',
                    documentType: d?.documentType || d?.ocrData?.documentType || '',
                    documentTypeName: d?.documentTypeName || d?.ocrData?.documentTypeName || '',
                    filename: d?.filename || d?.fileName || 'Document.pdf',
                    fileUrl: safeUrl,
                    mimeType: d?.mimeType || 'application/pdf',
                    status: d?.status === 'APPROVED' || d?.status === 'VERIFIED' ? 'VERIFIED' : d?.status === 'REJECTED' ? 'REJECTED' : 'PENDING',
                    ocrData: d?.ocrData
                        ? {
                              ...d.ocrData,
                              taxId: d.ocrData.taxId || d.ocrData.documentNumber || '',
                          }
                        : undefined,
                    uploadedAt: d?.uploadedAt || src?.createdAt || new Date().toISOString(),
                    isReplaced: Boolean(d?.supersededAt),
                };
            }),
            representatives: rawMembers.map((m: any) => {
                const full = String(m?.fullName || '').trim();
                const parts = full ? full.split(/\s+/) : [];
                const firstName = m?.firstName || parts[0] || '';
                const lastName = m?.lastName || parts.slice(1).join(' ') || '';
                const kd = m?.kycDetails && typeof m.kycDetails === 'object' ? m.kycDetails : {};
                const appRegObj = typeof m?.kycAppRegistration === 'object' && m?.kycAppRegistration ? m.kycAppRegistration : null;
                const kycAppRegistrationId = String(
                    kd.appRegistrationId || appRegObj?._id || m?.kycAppRegistration || ''
                ).trim() || undefined;

                const rawKycStatus = String(m?.kycStatus || kd.status || 'PENDING').toUpperCase();
                let kycStatus: BusinessRegistrationDossier['representatives'][number]['kycStatus'] = 'PENDING';
                if (rawKycStatus === 'COMPLETED' || rawKycStatus === 'COMPLETED_WITHOUT_KYC') {
                    kycStatus = 'COMPLETED';
                } else if (rawKycStatus === 'NEEDS_MANUAL_VERIFICATION' || rawKycStatus === 'NEEDS_MANUAL_REVIEW') {
                    kycStatus = 'NEEDS_MANUAL_VERIFICATION';
                } else if (rawKycStatus === 'INVITED') {
                    kycStatus = 'INVITED';
                } else if (rawKycStatus === 'FAILED' || rawKycStatus === 'REJECTED') {
                    kycStatus = 'FAILED';
                } else if (
                    rawKycStatus === 'STARTED' ||
                    rawKycStatus === 'IN_PROGRESS' ||
                    rawKycStatus === 'ONGOING' ||
                    Boolean(kd.documentValidation || kd.documentUrl)
                ) {
                    kycStatus = 'IN_PROGRESS';
                }

                const resolvedFrontUrl =
                    kd.documentFrontUrl ||
                    kd.documentUrl ||
                    m?.documentFrontUrl ||
                    m?.documentUrl ||
                    kd.documentValidation?.frontUrl ||
                    kd.documentValidation?.url ||
                    undefined;
                const resolvedBackUrl =
                    kd.documentBackUrl ||
                    m?.documentBackUrl ||
                    kd.documentValidation?.backUrl ||
                    undefined;
                const resolvedStep = kd.currentStep || appRegObj?.currentStep || m?.currentStep || undefined;

                return {
                    _id: String(m?._id || ''),
                    firstName,
                    lastName,
                    fullName: full || `${firstName} ${lastName}`.trim(),
                    role: m?.role || 'legal_representative',
                    isUBO: Boolean(m?.isUBO),
                    ownershipPercentage: Number(m?.ownershipPercentage) || 0,
                    documentType: m?.documentType || kd.documentValidation?.documentType || 'CC',
                    documentNumber: String(m?.documentNumber || kd.documentValidation?.documentNumber || ''),
                    email: m?.email || '',
                    phone: m?.phone || '',
                    kycStatus,
                    kycAppRegistrationId,
                    currentStep: resolvedStep,
                    kycCurrentStep: resolvedStep,
                    documentUrl: resolvedFrontUrl,
                    documentFrontUrl: resolvedFrontUrl,
                    documentBackUrl: resolvedBackUrl,
                    documentFaceUrl: kd.documentFaceUrl || m?.documentFaceUrl || undefined,
                    selfieUrl: kd.selfieUrl || m?.selfieUrl || undefined,
                    livenessScore: kd.livenessScore ?? m?.livenessScore ?? undefined,
                    faceCompareScore: kd.faceCompareScore ?? m?.faceCompareScore ?? undefined,
                    biometricStatus: kd.biometricStatus ?? null,
                    isPrimary: Boolean(m?.isPrimaryRepresentative),
                    ownAnswer: m?.ownAnswer?.answer
                        ? { answer: m.ownAnswer.answer, statedShare: m.ownAnswer.statedShare }
                        : null,
                    failedTries: Array.isArray(m?.failedKycAppRegistrations) ? m.failedKycAppRegistrations.length : 0,
                    documentValidation: kd.documentValidation || null,
                    idMatch: m?.idMatch || null,
                    inviteSentAt: m?.inviteSentAt || m?.invitedAt,
                    verifiedAt: kd.verifiedAt || m?.verifiedAt || m?.completedAt,
                    inviteUrl:
                        m?.inviteUrl ||
                        ((m?.kycToken || m?.invitationToken) && resolvedProjectId
                            ? `${basePortalUrl}/verify/${resolvedProjectId}?token=${encodeURIComponent(String(m?.kycToken || m?.invitationToken))}&rep=1&handoff=1`
                            : undefined),
                };
            }),
            officialRegistryChecks,
            unansweredChecks: this._unansweredChecks(src),
            review: this._reviewOf(src),
            riskAssessment,
            notes: src?.notes || src?.manualReviewLog?.[src.manualReviewLog.length - 1]?.note || '',
            createdAt: src?.createdAt || new Date().toISOString(),
            updatedAt: src?.updatedAt || new Date().toISOString(),
        };
    }

    private _assessRisk(
        registry: RegistryCheckStatus,
        sanctions: 'CLEAN' | 'FLAGGED' | 'NOT_CHECKED',
        redFlagsDetails: unknown
    ): BusinessRegistrationDossier['riskAssessment'] {
        const reasonKeys: string[] = [];
        if (sanctions === 'FLAGGED') reasonKeys.push('smartBusiness.dossier.reasonWatchlist');
        if (registry === 'MISMATCH' || registry === 'FAILED') reasonKeys.push('smartBusiness.dossier.reasonRegistry');
        if (registry === 'NOT_CHECKED') reasonKeys.push('smartBusiness.dossier.reasonRegistryNotChecked');
        if (sanctions === 'NOT_CHECKED') reasonKeys.push('smartBusiness.dossier.reasonSanctionsNotChecked');
        if (!reasonKeys.length) reasonKeys.push('smartBusiness.dossier.reasonChecksPassed');

        return {
            score:
                sanctions === 'FLAGGED'
                    ? 'HIGH'
                    : registry === 'MISMATCH' || registry === 'FAILED'
                      ? 'MEDIUM'
                      : registry === 'ACTIVE' && sanctions === 'CLEAN'
                        ? 'LOW'
                        : null,
            reasonKeys,
            reasons: Array.isArray(redFlagsDetails)
                ? redFlagsDetails.map((d: any) => (typeof d === 'string' ? d : d?.reason)).filter(Boolean)
                : [],
        };
    }
}
