import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';

import { ProjectFlowOtpEmailEditorComponent } from 'app/core/project-flow-otp-email/project-flow-otp-email-editor.component';
import { DataRetentionService } from 'app/core/data-retention/data-retention.service';
import { RetentionPolicyFormComponent } from 'app/core/data-retention/retention-policy-form.component';
import type { RetentionPolicy } from 'app/core/data-retention/retention.model';
import {
    buildProjectRetentionOverride,
    defaultRetentionPolicy,
    faceImagesHeldUntilHold,
    getRetentionModeLabel,
    policyFromStored,
} from 'app/core/data-retention/retention.util';
import {
    calibrateArcFaceCompareThreshold,
    documentFailureReasonKey,
    livenessFailureReasonKey,
    thresholdScoreBarClass,
} from '../app-registration-record.utils';
import {
    flowStatusTranslationKey,
    isIncompleteSmartAccessWizard,
    isNumericStepValue,
    resumeStepIndex,
} from 'app/modules/smart-access/projects/setup/smart-access-setup-draft.util';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import { isScreeningOn } from '../setup/screening-state.util';
import {
    isActiveUserHumanId,
    pickPrimaryEnrollFlow,
    resolveEnrollModeBadge,
} from '../onboarding-flow.util';
import {
    enrollmentSegment,
    flowEnrollmentClient,
    readVerifyStyle,
    VERIFY_STYLE_LABELS,
} from '../enrollment-client.util';
import {
    resolveStatusTone,
    summarizeFunnelMetrics,
    type StatusTone,
} from '../project-records/project-records.util';
import { environment } from 'environments/environment';
import type {
    AppRegistrationFunnel,
    EnrollClientRef,
    EnrollProject,
    EnrollProjectBranding,
    EnrollProjectFlow,
    FunnelBucket,
} from '../smart-enroll-projects.types';
import { PROJECT_NOT_IN_ACCOUNT_KEY } from 'app/core/projects/openable-project.util';

/** Step values with a translated label; the backend can report others, which render raw. */
const FUNNEL_STEP_LABELS = new Set([
    '1',
    'not_started',
    'instructions',
    'signUpForm',
    'basicInformation',
    'document',
    'liveness',
    'form',
    'end',
    'skipKYC',
    'adminOverride',
]);

interface BrandingPreview {
    logo?: string;
    image?: string;
    titleColor: string;
    textColor: string;
    buttonColor: string;
    buttonTextColor: string;
    backgroundColor: string;
    backgroundStyle?: string;
    imageBackgroundColor: string;
}

interface DocumentCountryPreview {
    country: string;
    activeCategories: { documentCategory: string; templates: number }[];
}

interface DocumentsPreview {
    target: 'personal' | 'business';
    attemptLimit: number;
    verificationMethods: string[];
    screening: boolean;
    informationVerification: boolean;
    criminalHistoryVerification: boolean;
    criminalEndpoints: string[];
    countries: DocumentCountryPreview[];
}

interface SwatchEntry {
    key: keyof BrandingPreview;
    labelKey: string;
    value: string;
}

/**
 * Read-only Overview for a Smart Enroll project.
 *
 * Renders a brand-themed hero plus per-section preview cards (basic info,
 * sign-up form, documents, liveness, representatives for KYB, integrations
 * and brand palette). Each card has an "Edit" button that deep-links into the
 * matching wizard step at `/smart-enroll/projects/:id/setup/:step`.
 *
 * The legacy `?section=...` query-param panels are kept as a thin compatibility
 * layer for incoming links.
 */
@Component({
    selector: 'project-detail',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ClipboardModule,
        MatButtonModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        MatTooltipModule,
        TranslocoModule,
        ProjectFlowOtpEmailEditorComponent,
        RetentionPolicyFormComponent,
    ],
    templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _projectsService = inject(SmartEnrollProjectsService);
    private _retention = inject(DataRetentionService);
    private _clipboard = inject(Clipboard);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);

    private _sectionSub?: Subscription;

    project = signal<EnrollProject | null>(null);
    incompleteWizard = computed(() => isIncompleteSmartAccessWizard(this.project(), 6));
    loading = signal(true);
    errorKey = signal<string | null>(null);
    section = signal<string | null>(null);
    showOtpEmailEditor = signal(false);

    editingRetention = signal(false);
    savingRetention = signal(false);
    retentionOverrideEnabled = signal(false);
    retentionPolicy = signal<RetentionPolicy>(defaultRetentionPolicy());

    /** Saved project override, or the account default when this project does not override it. */
    effectivePolicy = computed(() => policyFromStored(this.project()?.dataRetention) ?? defaultRetentionPolicy());

    /** True when the project stores its own retention object. */
    effectiveRetentionIsOverride = computed(() => policyFromStored(this.project()?.dataRetention) != null);

    effectiveDocMode = computed(() => this.effectivePolicy().types.documentImages.mode);
    effectiveFaceMode = computed(() => this.effectivePolicy().types.faceImages.mode);
    effectiveOcrMode = computed(() => this.effectivePolicy().types.ocrExtraction.mode);
    effectiveLivenessMode = computed(() => this.effectivePolicy().types.documentLiveness.mode);
    effectiveWebhookHoldHours = computed(() => this.effectivePolicy().webhookHoldHours);
    effectiveAllowManualDelete = computed(() => this.effectivePolicy().allowManualDelete);
    effectiveFaceHeldUntilHold = computed(() => faceImagesHeldUntilHold(this.effectivePolicy()));

    effectiveIsCustomized = computed(() => {
        const policy = this.effectivePolicy();
        return (
            this.effectiveDocMode() !== policy.mode ||
            this.effectiveFaceMode() !== policy.mode ||
            this.effectiveOcrMode() !== policy.mode ||
            this.effectiveLivenessMode() !== policy.mode
        );
    });

    /** Null until the aggregation returns, or when it fails; the card simply does not render. */
    funnel = signal<AppRegistrationFunnel | null>(null);
    funnelMetrics = computed(() => summarizeFunnelMetrics(this.funnel()));
    copiedLiveUrl = signal(false);
    copiedProjectId = signal(false);

    flow = computed<EnrollProjectFlow | null>(() => {
        const p = this.project();
        return p ? pickPrimaryEnrollFlow(p) : null;
    });

    modeBadge = computed(() => {
        const p = this.project();
        return p ? resolveEnrollModeBadge(p) : 'full_kyc';
    });

    isActiveUser = computed(() => {
        const p = this.project();
        return p ? isActiveUserHumanId(p) : false;
    });

    humanAuthnPreview = computed(() => {
        const f = this.flow();
        if (!f) return null;
        const isLegacy = f.type === 'humanAuthn';
        const isEnabled = isLegacy || Boolean(f.humanAuthn?.enabled);
        if (!isEnabled) return null;
        const ha = f.humanAuthn ?? {};
        const score = Math.round(calibrateArcFaceCompareThreshold(ha.compareMinScore, 0.75) * 100);
        return {
            isLegacy,
            mode: ha.mode || 'standard',
            tolerance: ha.tolerance || 'REGULAR',
            compareMinScore: score,
            livenessAtCreation: ha.livenessAtCreation !== false,
            outputFormat: ha.outputFormat || 'string',
            publicDataKeys: Array.isArray(ha.publicDataKeys)
                ? ha.publicDataKeys
                : ['fullName', 'email', 'phone', 'documentNumber'],
            storageProvider: f.storage?.provider || 'ipfs',
        };
    });

    enrollmentClient = computed(() => flowEnrollmentClient(this.flow()));

    verifyStyleLabel = computed(() => {
        const style = readVerifyStyle(this.flow());
        if (!style) return null;
        const labels = VERIFY_STYLE_LABELS[style];
        if (!labels) return style.toUpperCase();
        const lang = (this._transloco?.getActiveLang() || 'es').toLowerCase();
        return lang.startsWith('es') ? labels.es : labels.en;
    });

    liveEnrollmentUrl = computed(() => {
        const p = this.project();
        if (!p?._id) return '';
        const base = (environment.kycBaseUrl ?? '').replace(/\/+$/, '');
        return `${base}/${enrollmentSegment(this.enrollmentClient())}/${p._id}`;
    });

    target = computed<'personal' | 'business'>(() => {
        const t = this.flow()?.target ?? this.project()?.target;
        return t === 'business' ? 'business' : 'personal';
    });

    /** Section 0 — Basic info. */
    basicPreview = computed(() => {
        const p = this.project();
        return {
            name: p?.name ?? '',
            contactEmail: p?.contactEmail ?? '',
            defaultLanguage: p?.defaultLanguage ?? 'en',
            allowedCountries: p?.allowedCountries ?? [],
            privacyUrl: p?.privacyUrl ?? '',
            termsAndConditionsUrl: p?.termsAndConditionsUrl ?? '',
            dpo: p?.dataProtection ?? null,
        };
    });

    /** Section 1 — Sign-up form. */
    signUpPreview = computed(() => {
        const f = this.flow();
        const sf = ((f?.signUpForm ?? (f?.onboardingSettings as any)?.signUpForm) ?? {}) as Record<string, unknown>;
        let fullNameStyle = sf['fullNameStyle'] as 'separate' | 'together' | undefined;
        if (!fullNameStyle) {
            if (sf['firstName'] && sf['lastName']) {
                fullNameStyle = 'separate';
            } else if (sf['fullName']) {
                fullNameStyle = 'together';
            }
        }
        const businessBasicInfoStyle = sf['businessBasicInfoStyle'] as 'name' | 'name_number' | undefined;
        return {
            target: this.target(),
            fullName: !!(sf['fullName'] || sf['firstName'] || sf['lastName']),
            fullNameStyle,
            businessBasicInfo: !!sf['businessBasicInfo'],
            businessBasicInfoStyle,
            email: !!sf['email'],
            emailGateway: (sf['emailGateway'] as string) ?? 'none',
            phone: !!sf['phone'],
            phoneGateway: (sf['phoneGateway'] as string) ?? 'none',
            countryCode: (sf['countryCode'] as string) ?? '',
            additionalFields: (sf['additionalFields'] ?? sf['extraFields'] ?? []) as string[],
            address: !!sf['address'],
            showTermsAndConditions: !!sf['showTermsAndConditions'],
            showPrivacyNotice: !!sf['showPrivacyNotice'],
        };
    });

    /** Section 2 — Documents (or business verification for KYB). */
    documentsPreview = computed<DocumentsPreview>(() => {
        const f = this.flow();
        const target = this.target();
        const docsV3 = target === 'business' ? f?.business : f?.documents;
        const isV3 = !!docsV3 && Object.keys(docsV3).length > 0;

        let attemptLimit = 3;
        let verificationMethods: string[] = [];
        let screening = false;
        let informationVerification = false;
        let criminalHistoryVerification = false;
        let criminalEndpoints: string[] = [];
        let countries: DocumentCountryPreview[] = [];

        if (isV3) {
            const docs = docsV3 ?? {};
            attemptLimit = (docs['attemptLimit'] as number) ?? 3;
            verificationMethods = (docs['verificationMethods'] as string[]) ?? [];
            screening = isScreeningOn(docs);
            informationVerification = !!docs['informationVerification'];
            criminalHistoryVerification = !!docs['criminalHistoryVerification'];
            // The saved list stays when the check is off, so it is shown only while the check runs.
            criminalEndpoints = criminalHistoryVerification ? ((docs['criminalHistoryVerificationEndpoints'] as string[]) ?? []) : [];
            
            const documentTypes = (docs['documentTypes'] as Record<string, unknown>[]) ?? [];
            countries = documentTypes.map((dt) => {
                const configurations = (dt['configurations'] as Record<string, unknown>[]) ?? [];
                return {
                    country: (dt['country'] as string) ?? '',
                    activeCategories: configurations
                        .filter((c) => !!c['active'])
                        .map((c) => {
                            const templates = (c['documentTemplates'] as Record<string, unknown>[]) ?? [];
                            return {
                                documentCategory: (c['documentCategory'] as string) ?? '',
                                templates: templates.filter((tpl) => !!tpl['promptTemplate']).length,
                            };
                        }),
                };
            });
        } else {
            const docV2 = ((f?.onboardingSettings as any)?.['document'] ?? {}) as Record<string, unknown>;
            attemptLimit = (docV2['maxAttempts'] as number) ?? 3;
            
            const uploadAllowed = docV2['uploadDocumentAllowed'] !== false;
            const scanAllowed = docV2['scanDocumentAllowed'] !== false;
            if (uploadAllowed) verificationMethods.push('upload');
            if (scanAllowed) verificationMethods.push('scan');

            informationVerification = !!docV2['verifyNames'];
            criminalHistoryVerification = !!docV2['verifyCriminalHistory'];
            screening = informationVerification || criminalHistoryVerification;
            criminalEndpoints = (docV2['criminalEndpoints'] as string[]) ?? [];

            const activeCategories: { documentCategory: string; templates: number }[] = [];
            if (!!docV2['useGovernmentID']) {
                activeCategories.push({ documentCategory: 'government_id', templates: 0 });
            }
            if (!!docV2['usePassport']) {
                activeCategories.push({ documentCategory: 'passport', templates: 0 });
            }
            if (!!docV2['useLicense']) {
                activeCategories.push({ documentCategory: 'license', templates: 0 });
            }

            const countriesList = this.project()?.allowedCountries ?? [];
            if (countriesList.length > 0) {
                countries = countriesList.map((c) => ({
                    country: c,
                    activeCategories,
                }));
            } else {
                countries = [
                    {
                        country: 'Global',
                        activeCategories,
                    }
                ];
            }
        }

        return {
            target,
            attemptLimit,
            verificationMethods,
            screening,
            informationVerification,
            criminalHistoryVerification,
            criminalEndpoints,
            countries,
        };
    });

    /** Section 3 — Liveness. */
    livenessPreview = computed(() => {
        const f = this.flow();
        const isV3 = !!f?.liveness || f?.type === 'humanAuthn';
        const pct = (v?: number) => {
            if (typeof v === 'number') {
                return v > 1 ? Math.round(v) : Math.round(v * 100);
            }
            return 0;
        };

        if (isV3) {
            const liveness = (f?.liveness ?? {}) as Record<string, unknown>;
            const rawCompareMin =
                (liveness['compareMinScore'] as number | undefined) ??
                f?.humanAuthn?.compareMinScore;
            return {
                kycType: (liveness['kycType'] as 'traditional' | 'zero_knowledge') ?? 'traditional',
                attemptLimit: (liveness['attemptLimit'] as number) ?? 3,
                minScore: pct((liveness['minScore'] as number | undefined) ?? 0.65),
                compareMinScore: rawCompareMin != null ? pct(calibrateArcFaceCompareThreshold(rawCompareMin)) : 0,
                searchMinScore: pct(liveness['searchMinScore'] as number | undefined),
                searchMode: (liveness['searchMode'] as string) ?? 'FAST',
            };
        } else {
            const livenessV2 = ((f?.onboardingSettings as any)?.['liveness'] ?? {}) as Record<string, unknown>;
            const docV2 = ((f?.onboardingSettings as any)?.['document'] ?? {}) as Record<string, unknown>;
            const rawCompareMin = docV2['compareMinScore'] as number | undefined;
            return {
                kycType: 'traditional' as const,
                attemptLimit: (livenessV2['maxAttempts'] as number) ?? 3,
                minScore: pct(livenessV2['livenessMinScore'] as number | undefined),
                compareMinScore: rawCompareMin != null ? pct(calibrateArcFaceCompareThreshold(rawCompareMin)) : 0,
                searchMinScore: pct(livenessV2['searchMinScore'] as number | undefined),
                searchMode: (livenessV2['searchMode'] as string) ?? 'FAST',
            };
        }
    });

    /** Section 3 (business) — Representatives. */
    representativesPreview = computed(() => {
        if (this.target() !== 'business') return null;
        const r = (this.flow()?.representatives ?? {}) as Record<string, unknown>;
        return {
            minRepresentatives: (r['minRepresentatives'] as number) ?? 1,
            maxRepresentatives: (r['maxRepresentatives'] as number) ?? 1,
            notificationType: (r['notificationType'] as string) ?? 'email',
        };
    });

    /** Section 4 — Integrations. */
    integrationsPreview = computed(() => {
        const i = (this.flow()?.integrations ?? {}) as Record<string, unknown>;
        return {
            redirectUrl: (i['redirectUrl'] as string) ?? '',
            webhook: (i['webhook'] as string) ?? '',
            source: (i['source'] as string) ?? 'NONE',
            apiUrl: (i['apiUrl'] as string) ?? '',
        };
    });

    /** Section 5 — Branding. */
    brandingPreview = computed<BrandingPreview>(() => {
        const b = (this.project()?.branding ?? {}) as EnrollProjectBranding;
        return {
            logo: b.logo,
            image: b.image,
            titleColor: b.titleColor || '#0f172a',
            textColor: b.textColor || b.txtColor || '#475569',
            buttonColor: b.buttonColor || '#2563eb',
            buttonTextColor: b.buttonTextColor || b.buttonTxtColor || '#ffffff',
            backgroundColor: b.backgroundColor || b.bgColor || '#ffffff',
            backgroundStyle: b.backgroundStyle,
            imageBackgroundColor: b.imageBackgroundColor || '#ffffff',
        };
    });

    swatchEntries = computed<SwatchEntry[]>(() => {
        const b = this.brandingPreview();
        return [
            { key: 'titleColor', labelKey: 'smartEnrollProjects.setup.ui.colors.title', value: b.titleColor },
            { key: 'textColor', labelKey: 'smartEnrollProjects.setup.ui.colors.text', value: b.textColor },
            { key: 'buttonColor', labelKey: 'smartEnrollProjects.setup.ui.colors.button', value: b.buttonColor },
            { key: 'buttonTextColor', labelKey: 'smartEnrollProjects.setup.ui.colors.buttonText', value: b.buttonTextColor },
            { key: 'backgroundColor', labelKey: 'smartEnrollProjects.setup.ui.colors.background', value: b.backgroundColor },
            { key: 'imageBackgroundColor', labelKey: 'smartEnrollProjects.setup.ui.colors.imageBackground', value: b.imageBackgroundColor },
        ];
    });

    ngOnInit(): void {
        const id = this._route.snapshot.paramMap.get('projectId');
        if (!id) {
            this.goToList();
            return;
        }
        this._sectionSub = this._route.queryParamMap
            .pipe(map((q) => q.get('section')))
            .subscribe((s) => this.section.set(s));

        this._loadProject(id);
    }

    private _loadProject(id: string): void {
        this.loading.set(true);
        this.errorKey.set(null);
        this._projectsService.getProjectFunnel(id).subscribe((funnel) => this.funnel.set(funnel));

        this._projectsService.getProject(id).subscribe({
            next: (p) => {
                this.project.set(p);
                this.loading.set(false);
                if (!p) this.errorKey.set(PROJECT_NOT_IN_ACCOUNT_KEY);
            },
            error: () => {
                this.errorKey.set('smartEnrollProjects.loadError');
                this.loading.set(false);
            },
        });
    }

    ngOnDestroy(): void {
        this._sectionSub?.unsubscribe();
    }

    goToList(): void {
        this._router.navigate(['/smart-enroll/projects']);
    }

    goToRecords(step?: string): void {
        const id = this.project()?._id;
        if (!id) return;
        // The funnel reports the creation-time `'1'` as `not_started`; the records list filters on
        // the stored value.
        const filter = step === 'not_started' ? '1' : step;
        this._router.navigate(['/smart-enroll/projects', id, 'records'], {
            queryParams: filter ? { step: filter } : {},
        });
    }

    goToRecordsByStatus(status?: string): void {
        const id = this.project()?._id;
        if (!id) return;
        this._router.navigate(['/smart-enroll/projects', id, 'records'], {
            queryParams: status && status !== 'all' ? { status } : {},
        });
    }

    statusTone(status: string): StatusTone {
        return resolveStatusTone(status);
    }

    copyLiveEnrollmentUrl(): void {
        const url = this.liveEnrollmentUrl();
        if (!url) return;
        this._clipboard.copy(url);
        this.copiedLiveUrl.set(true);
        setTimeout(() => this.copiedLiveUrl.set(false), 1800);
    }

    copyProjectId(): void {
        const id = this.project()?._id;
        if (!id) return;
        this._clipboard.copy(id);
        this.copiedProjectId.set(true);
        setTimeout(() => this.copiedProjectId.set(false), 1800);
    }

    openLiveEnrollment(): void {
        const url = this.liveEnrollmentUrl();
        if (!url || typeof window === 'undefined') return;
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    /** Translation key for a step value, falling back to the raw value when it is unknown. */
    stepLabelKey(step: string): string {
        return FUNNEL_STEP_LABELS.has(step) ? `smartEnrollProjects.step.${step}` : '';
    }

    /**
     * Share of the project's registrations sitting in a bucket, as a bar width.
     * Relative to the largest bucket rather than the total, so small buckets stay visible.
     */
    funnelBarWidth(count: number, buckets: FunnelBucket[]): number {
        const largest = Math.max(...buckets.map((bucket) => bucket.count), 0);

        return largest > 0 ? Math.max(Math.round((count / largest) * 100), 2) : 0;
    }

    /**
     * Translated label for a failure reason bucket.
     *
     * The raw `failedReason` can be an upstream message carrying internal paths, so the funnel
     * shows the same vetted labels as the record detail rather than the stored string.
     */
    documentFailureLabelKey(reason: string): string {
        return `smartEnrollProjects.recordDetail.documentFailedReason.${documentFailureReasonKey(reason)}`;
    }

    /** Translated label for a liveness failure reason bucket. */
    livenessFailureLabelKey(reason: string): string {
        return `smartEnrollProjects.recordDetail.biometricReason.${livenessFailureReasonKey(reason)}`;
    }

    flowStatusKey(): string {
        return flowStatusTranslationKey(this.flow()?.status, 'smartEnrollProjects.list');
    }

    isNumericStep(step: string): boolean {
        return isNumericStepValue(step);
    }

    /** Percentage of all registrations, for the label beside the count. */
    funnelShare(count: number): number {
        const total = this.funnel()?.total ?? 0;

        return total > 0 ? Math.round((count / total) * 100) : 0;
    }

    goToStaff(): void {
        const id = this.project()?._id;
        if (!id) return;
        this._router.navigate(['/smart-enroll/projects', id, 'staff']);
    }

    openSetup(step: number = 0): void {
        const id = this.project()?._id;
        if (!id) return;
        this._router.navigate(['/smart-enroll/projects', id, 'setup', step]);
    }

    continueSetup(): void {
        this.openSetup(resumeStepIndex(this.project(), 6));
    }

    clearSection(): void {
        const id = this.project()?._id;
        if (!id) return;
        this._router.navigate(['/smart-enroll/projects', id], { queryParams: {} });
    }

    sectionTitleKey(): string {
        const s = this.section();
        const mapKeys: Record<string, string> = {
            signup: 'smartEnrollProjects.detail.sectionSignup',
            documents: 'smartEnrollProjects.detail.sectionDocuments',
            liveness: 'smartEnrollProjects.detail.sectionLiveness',
            api: 'smartEnrollProjects.detail.sectionApi',
        };
        return s ? mapKeys[s] ?? 'smartEnrollProjects.detailTitle' : 'smartEnrollProjects.detailTitle';
    }

    clientId(project: EnrollProject | null): string | null {
        if (!project?.client) return null;
        return typeof project.client === 'string' ? project.client : (project.client as EnrollClientRef)._id;
    }

    docsUrl(): string {
        const lang = this._transloco.getActiveLang();
        const useEn = lang === 'fr' || lang !== 'es';
        return useEn
            ? 'https://docs.verifik.co/smartenroll'
            : 'https://docs.verifik.co/verifik-es/smartenroll';
    }

    copyValue(value: string, event?: Event): void {
        event?.stopPropagation();
        if (value) this._clipboard.copy(value);
    }

    formatDate(date?: string): string {
        if (!date) return '—';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
    }

    /** Tailwind class for the colored bar in the liveness card. */
    scoreBarClass(percent: number): string {
        return thresholdScoreBarClass(percent);
    }

    /**
     * Friendly label for a criminal-history endpoint identifier.
     * `local_api` is translated; `world_api_*` codes map to the agency's
     * proper-case name; anything else falls back to the raw code.
     */
    criminalEndpointLabel(value: string): string {
        if (value === 'local_api') {
            return this._transloco.translate('smartEnrollProjects.setup.documents.screening.localApi');
        }
        const map: Record<string, string> = {
            world_api_interpol: 'Interpol',
            world_api_fbi: 'FBI',
            world_api_dea: 'DEA',
            world_api_europol: 'Europol',
            world_api_ofac: 'OFAC',
            world_api_onu: 'ONU',
            world_api_csl: 'CSL',
            world_api_dss_most_wanted: 'DSS Most Wanted',
            world_api_us_terrorists: 'US Terrorist Exclusion',
            world_api_secret_service: 'Secret Service',
            world_api_sec: 'SEC Sanctions',
            world_api_health_exclusions: 'HHS Health Exclusions',
            world_api_cia_world_leaders: 'World Leaders (PEP)',
            world_api_eu_terrorists: 'EU Terrorists',
            world_api_eu_fsf: 'EU Financial Sanctions (FSF)',
            world_api_ofsi: 'UK OFSI Sanctions',
            world_api_world_bank: 'World Bank Debarred',
            world_api_iadb: 'IADB Sanctions',
            world_api_offshore_leaks: 'Offshore Leaks',
            colombia_api_inpec: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.inpec.title'
            ),
            colombia_api_identity_lookup_procuraduria: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.procuraduria.title'
            ),
            colombia_api_police_rnmc: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.rnmc.title'
            ),
            colombia_special_api_police_identity_lookup: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.police.title'
            ),
            colombia_api_jcc_sanctions: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.jccSanctions.title'
            ),
            colombia_api_paco_sanctions: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.pacoSanctions.title'
            ),
            colombia_api_rama_jepms: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.ramaJepms.title'
            ),
            colombia_api_adverse_media: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.adverseMedia.title'
            ),
            colombia_api_sicaac_cases: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.sicaacCases.title'
            ),
            colombia_api_sicaac_insolvency: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.colombia.sicaacInsolvency.title'
            ),
            peru_api_pep: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.peru.pep.title'
            ),
            brazil_api_pep: this._transloco.translate(
                'smartEnrollProjects.setup.documents.screening.checks.brazil.pep.title'
            ),
        };
        return map[value] ?? value;
    }

    toggleOtpEmailEditor(): void {
        this.showOtpEmailEditor.update((v) => !v);
    }

    closeOtpEmailEditor(): void {
        this.showOtpEmailEditor.set(false);
    }

    onOtpEmailSaved(): void {
        const id = this.project()?._id;
        if (!id) return;
        this._projectsService.getProject(id).subscribe({
            next: (p) => this.project.set(p),
        });
    }

    otpEmailBranding = computed(() => {
        const b = this.brandingPreview();
        return {
            logo: b.logo,
            name: this.project()?.name,
            buttonColor: b.buttonColor,
            buttonTextColor: b.buttonTextColor,
        };
    });

    /** Opens the override editor from the saved project policy. */
    startEditingRetention(): void {
        const saved = policyFromStored(this.project()?.dataRetention);
        this.retentionOverrideEnabled.set(saved != null);
        this.retentionPolicy.set(saved ?? defaultRetentionPolicy());
        this.editingRetention.set(true);
    }

    /** Closes the editor without writing. */
    cancelEditingRetention(): void {
        this.editingRetention.set(false);
    }

    /** Stores the shared form's latest policy. */
    onRetentionPolicyChange(policy: RetentionPolicy): void {
        this.retentionPolicy.set(policy);
    }

    /** Label for a retention mode. Empty means the account default. */
    getRetentionModeLabel(mode?: string | null): string {
        return getRetentionModeLabel(this._transloco.translate.bind(this._transloco), mode);
    }

    /**
     * Saves the project override, or clears it.
     * The body includes only enforced types and a 24–72 hour webhook hold.
     */
    saveRetention(): void {
        const id = this.project()?._id;
        if (!id || this.savingRetention()) return;

        this.savingRetention.set(true);
        const payload = this.retentionOverrideEnabled() ? buildProjectRetentionOverride(this.retentionPolicy()) : null;

        this._projectsService.updateProject(id, { dataRetention: payload }).subscribe({
            next: (res) => {
                this.savingRetention.set(false);
                this.editingRetention.set(false);
                this._retention.forgetProjectRetention(id);
                this._applySavedProject(id, res?.data);
                this._snackBar.open(this._transloco.translate('smartEnrollProjects.detail.retention.savedSuccess'), undefined, {
                    duration: 3000,
                });
            },
            error: () => {
                this.savingRetention.set(false);
                this._snackBar.open(this._transloco.translate('smartEnrollProjects.detail.retention.saveError'), undefined, {
                    duration: 4000,
                });
            },
        });
    }

    /** Keeps project flows if the update response omits them, then reloads. */
    private _applySavedProject(id: string, data: EnrollProject | undefined): void {
        if (data) {
            const currentFlows = this.project()?.projectFlows;
            this.project.set({
                ...data,
                projectFlows: data.projectFlows?.length ? data.projectFlows : currentFlows,
            });
        }
        this._projectsService.getProject(id).subscribe((project) => {
            if (project) this.project.set(project);
        });
    }
}
