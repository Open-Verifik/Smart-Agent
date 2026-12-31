import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { NgxPrintDirective } from 'ngx-print';
import { catchError, combineLatest, finalize, forkJoin, of, Subscription } from 'rxjs';
import { environment } from 'environments/environment';
import { DataRetentionService } from 'app/core/data-retention/data-retention.service';
import { manualEraseErrorKey } from 'app/core/data-retention/manual-erase.util';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { isSafeRasterImageDataUrl } from 'app/core/security/safe-url.util';
import { BarcodeValidationPanelComponent, type CedulaBarcodeValidation } from './barcode-validation-panel.component';
import { WebhookEventsComponent } from '../../smart-monitor/webhooks/webhook-events.component';
import { ScanDeleteConfirmDialogComponent } from '../smart-scan/scan-delete-confirm-dialog.component';
import {
    CaptureRequirementsDialogComponent,
    type CaptureRequirementsDialogData,
} from './capture-requirements-dialog.component';
import { DevApiHintDialogComponent } from './dev-api-hint-dialog.component';
import { buildDevApiHintBody, type DevApiHintI18n } from './dev-api-hint.util';
import {
    EnrollResendLinkDialogComponent,
    type EnrollResendLinkDialogResult,
} from './enroll-resend-link-dialog.component';
import { EnrollResumeHelpDialogComponent } from './enroll-resume-help-dialog.component';
import {
    DocumentFaceDialogComponent,
    type DocumentFaceDialogData,
    type DocumentFaceDialogResult,
} from './document-face-dialog.component';
import {
    DocumentTypeDialogComponent,
    type DocumentTypeDialogData,
    type DocumentTypeDialogResult,
} from './document-type-dialog.component';
import {
    NameReviewDialogComponent,
    type NameReviewDialogData,
    type NameReviewDialogResult,
} from './name-review-dialog.component';
import {
    ResolveStatusDialogComponent,
    type ResolveStatusDialogData,
    type ResolveStatusDialogResult,
} from './resolve-status-dialog.component';
import {
    buildFailedBiometricAttempts,
    buildFailedDocumentAttempts,
    buildManualVerificationReasons,
    canRerunCompare,
    cleanOcrExtraction,
    compareMinScoreDisplayPercent,
    documentFaceReasonKey,
    governmentNameResponse,
    isDocNoStorage,
    isDocPurged,
    isDocumentTypeUndetected,
    isFaceNoStorage,
    isFacePurged,
    isNameVerificationPerformed,
    livenessAttemptUsage,
    livenessMinScoreDisplayPercent,
    manualNameReviewDecision,
    nameVerificationSkip,
    normalizeUnitScore,
    pickEnrollmentFaceMedia,
    recordFullName,
    recordRetentionNotice,
    requiresDocumentRescan,
    resolveCaptureState,
    resolveCompareStatus,
    resolveLivenessMinScoreUnit,
    resolveNameState,
    resolveOtpStepState,
    scoreToPercent,
    showNameVerificationSection,
    type CompareStatus,
    type FailedBiometricAttempt,
    type FailedDocumentAttempt,
    type GovernmentNameResponse,
    type ManualVerificationReason,
    type NameVerificationSkip,
    type RecordRetentionNotice,
    type StepId,
    type StepState,
} from './app-registration-record.utils';
import { backgroundStepState, summarizeBackgroundCheck } from './background-check.util';
import { ImagePreviewDialogComponent } from './image-preview-dialog.component';
import {
    buildRecordChecklist,
    currentReviewerDecision,
    humanizeDocumentFieldValue,
    resolveRecordVerdict,
    resolveTabDotTone,
    type RecordChecklistItem,
    type RecordDetailTabId,
    type RecordVerdict,
} from './project-record-detail.util';
import { NewPhotoDialogComponent, type NewPhotoDialogData, type NewPhotoDialogResult } from './record-review/new-photo-dialog.component';
import { buildRecordReview, isDecidedStatus, type ReviewOutcome } from './record-review/record-review.util';
import { ReviewDecisionActionsComponent } from './record-review/review-decision-actions.component';
import { ReviewDecisionService, type ReviewDecisionStatus } from './record-review/review-decision.service';
import { ReviewPassComponent } from './record-review/review-pass.component';
import { ReviewQuestionComponent, type ReviewPhotos } from './record-review/review-question.component';
import { resolveStatusTone, type StatusTone } from './project-records/project-records.util';
import { APP_REGISTRATION_DETAIL_POPULATES, SmartEnrollProjectsService } from './smart-enroll-projects.service';
import type {
    AppRegistrationDetail,
    ConsentSessionDetail,
    EnrollProject,
    ManualReviewLogEntry,
    ResolvableAppRegistrationStatus,
} from './smart-enroll-projects.types';
import type { DocumentClassification } from '../smart-scan/smart-scan.types';

/** Name-match metrics for one source, with an explicit "did the lookup run" flag. */
interface NameMatchColumn {
    performed: boolean;
    firstNameMatchPercentage: number | null;
    lastNameMatchPercentage: number | null;
    fullNameMatchPercentage: number | null;
    namesMatch: boolean | null;
}

const STEP_ORDER: StepId[] = [
    'consent',
    'information',
    'email',
    'phone',
    'documents',
    'biometrics',
    'compare',
    'verdict',
    'events',
];

const SKIP_INFO_KEYS = new Set([
    '_id',
    '__v',
    'criminalData',
    'inputMethod',
    'validationMethod',
    'webhook',
    'type',
    'deleted',
]);

/** Shown only in the "Session & technical details" card, not in the signup grid */
const HIDDEN_INFORMATION_KEYS = new Set([
    'appRegistration',
    'client',
    'project',
    'projectFlow',
    'documentValidation',
    'emailValidation',
    'phoneValidation',
    'biometricValidation',
    'informationValidation',
    'status',
    'createdAt',
    'updatedAt',
    'ipAddress',
    'userAgent',
    'deviceId',
    'sessionId',
    'correlationId',
    'requestId',
    'firstNameMatchPercentage',
    'lastNameMatchPercentage',
    'fullNameMatchPercentage',
    'namesMatch',
]);

/** Name-match snapshot: gov/OCR vs signup — shown in Name match card only (see client-panel project-record) */
const NAME_MATCH_SNAPSHOT_KEYS = new Set([
    'firstNameMatchPercentage',
    'lastNameMatchPercentage',
    'fullNameMatchPercentage',
    'namesMatch',
]);

/** Stable order for technical rows sourced from `informationValidation` */
const TECHNICAL_METADATA_KEY_ORDER: string[] = [
    'status',
    'createdAt',
    'updatedAt',
    'ipAddress',
    'userAgent',
    'client',
    'project',
    'projectFlow',
    'appRegistration',
    'deviceId',
    'sessionId',
    'correlationId',
    'requestId',
];

/** Keys excluded from the CV personal block — email/phone have their own card, name is in the header,
 * and the facts strip already shows DOB / gender / nationality / country at the top. */
const RESUME_PERSONAL_EXCLUDE = new Set<string>([
    'email',
    'phone',
    'countryCode',
    'fullName',
    'firstName',
    'lastName',
    'middleName',
    'secondName',
    'dateOfBirth',
    'birthDate',
    'gender',
    'sex',
    'nationality',
    'country',
]);

/** Keys probed (in order) for the identity facts strip. */
const RESUME_FACT_KEYS: string[] = ['dateOfBirth', 'birthDate', 'gender', 'sex', 'nationality', 'country'];

/** OCR keys the resume excludes because they're already shown elsewhere (extracted name). */
const RESUME_DOCUMENT_OCR_EXCLUDE = new Set<string>([
    'First Name',
    'Last Name',
    'Full Name',
    'First Name MRZ',
    'Last Name MRZ',
    'Middle Name',
    'Second Last Name',
    'Second Last Name MRZ',
    'First Last Name MRZ',
    'Name 1',
    'Name 2',
    'Name 3',
]);

@Component({
    selector: 'project-record-detail',
    standalone: true,
    imports: [
        ClipboardModule,
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatDialogModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        MatTooltipModule,
        NgxPrintDirective,
        BarcodeValidationPanelComponent,
        DesignSwitchComponent,
        ReviewDecisionActionsComponent,
        ReviewPassComponent,
        ReviewQuestionComponent,
        TranslocoModule,
        WebhookEventsComponent,
        HasStaffPermissionDirective,
    ],
    templateUrl: './project-record-detail.component.html',
    styleUrls: ['./project-record-detail.component.scss'],
})
export class ProjectRecordDetailComponent implements OnInit, OnDestroy {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _projectsService = inject(SmartEnrollProjectsService);
    private _sanitizer = inject(DomSanitizer);
    private _transloco = inject(TranslocoService);
    private _cdr = inject(ChangeDetectorRef);
    private _dialog = inject(MatDialog);
    private _snackBar = inject(MatSnackBar);
    private _retention = inject(DataRetentionService);
    private _clipboard = inject(Clipboard);
    private _decisions = inject(ReviewDecisionService);
    private _screenDesign = inject(ScreenDesignService);
    private readonly _lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });

    private readonly _resendForbiddenStatuses = new Set(['COMPLETED_WITHOUT_KYC', 'COMPLETED', 'FAILED']);
    readonly printSectionId = 'enrollment-print-section';

    @ViewChild('eventsPanel') private _eventsPanel?: WebhookEventsComponent;
    @ViewChild('lightboxDialog') private _lightboxDialogRef?: ElementRef<HTMLDialogElement>;

    @ViewChild('tablist') private _tablist?: ElementRef<HTMLElement>;

    readonly detailTabs: Array<{ id: RecordDetailTabId; labelKey: string }> = [
        { id: 'overview', labelKey: 'smartEnrollProjects.recordDetail.tabs.overview' },
        { id: 'document', labelKey: 'smartEnrollProjects.recordDetail.tabs.document' },
        { id: 'biometrics', labelKey: 'smartEnrollProjects.recordDetail.tabs.biometrics' },
        { id: 'names', labelKey: 'smartEnrollProjects.recordDetail.tabs.names' },
        { id: 'events', labelKey: 'smartEnrollProjects.recordDetail.tabs.events' },
    ];

    activeTab = signal<RecordDetailTabId>('overview');
    evidenceDocSide = signal<'front' | 'back' | 'portrait'>('front');
    copiedRecordId = signal(false);
    lightboxImage = signal<{ src: SafeUrl | string; title: string } | null>(null);
    private _lightboxPressedOutside = false;
    private _copyIdTimer: ReturnType<typeof setTimeout> | null = null;

    private _sub: Subscription | null = null;
    private _routeSub: Subscription | null = null;
    private _observer: IntersectionObserver | null = null;
    /** fieldLabel() runs per row on every change detection pass; keyed by `lang|field`. */
    private _fieldLabelCache = new Map<string, string>();

    private readonly _queueStorageKey = 'verifik_review_queue_kyc_v1';
    fromReviewQueue = signal(false);
    queueItems = signal<Array<{ projectId: string; recordId: string; title: string }>>([]);

    @Input() embeddedProjectId = '';
    @Input() embeddedRecordId = '';
    @Input() businessRecordId = '';
    @Input() businessCompanyName = '';
    @Output() backToBusinessRecord = new EventEmitter<void>();

    projectId = '';
    recordId = '';
    loading = signal(true);
    errorKey = signal<string | null>(null);
    project = signal<EnrollProject | null>(null);
    record = signal<AppRegistrationDetail | null>(null);
    ocrDisplayKeys = signal<string[]>([]);
    ocrData = signal<Record<string, unknown>>({});
    activeStep = signal<StepId>('information');
    deleteLoading = signal(false);
    deleteErrorKey = signal<string | null>(null);
    /** `null` means the flag could not be resolved, so the button stays available. */
    allowManualDelete = signal<boolean | null>(null);
    eraseAccessLoading = signal(false);
    eraseLoading = signal(false);
    eraseErrorKey = signal<string | null>(null);
    exportLoading = signal(false);
    devView = signal(false);
    nameActionLoading = signal(false);
    compareActionLoading = signal(false);
    private _savedSub: Subscription | null = null;

    /** A sign-up that waits for a person. Inside a SmartBusiness file the old page stays. */
    readonly awaitsDecision = computed(
        () =>
            !this.loading() &&
            !this.errorKey() &&
            !this.partOfBusiness() &&
            this.record()?.status === 'NEEDS_MANUAL_VERIFICATION'
    );
    /** What the reviewer decided. The new design stays on the page and tells it. */
    readonly outcome = computed<ReviewOutcome | null>(() => {
        const r = this.record();
        const entry = isDecidedStatus(r?.status) ? currentReviewerDecision(r) : null;
        if (!entry || this.loading() || this.errorKey() || this.partOfBusiness()) return null;
        const at = entry.createdAt ? DateTime.fromISO(entry.createdAt).setLocale(this._lang()) : null;
        return {
            approved: r?.status?.toUpperCase() !== 'FAILED',
            who: this._reviewerName(entry),
            when: at?.toLocaleString(DateTime.DATETIME_MED) ?? '',
            note: entry.note?.trim() ?? '',
        };
    });
    readonly partOfBusiness = signal(false);
    /** The question and the pass take the place of the evidence and verdict cards. */
    readonly newDesign = computed(
        () => (this.awaitsDecision() || !!this.outcome()) && !this.devView() && this._screenDesign.isNew()
    );
    readonly showsBar = computed(() => this.newDesign() && this.awaitsDecision());
    readonly review = computed(() => {
        const r = this.record();
        const lang = this._lang();
        return r
            ? buildRecordReview(r, (iso) => DateTime.fromISO(iso).setLocale(lang).toLocaleString(DateTime.DATE_MED))
            : null;
    });

    readonly reviewPhotos = computed<ReviewPhotos>(() => {
        const r = this.record();
        return {
            selfie: this.enrollmentSelfieSrc(r),
            portrait: this.documentFaceSrc(r),
            front: this.documentFrontSrc(r),
            back: this.documentBackSrc(r),
            documentNotStored: this.isRecordDocNoStorage(r) || this.isRecordDocPurged(r),
            selfieNotStored: this.isRecordFaceNoStorage(r) || this.isRecordFacePurged(r),
        };
    });

    constructor() {
        // The Help button floats where the decision bar is, so it makes room while the bar is there.
        effect(() => document.body.classList.toggle('has-decision-bar', this.showsBar()));
    }

    ngOnInit(): void {
        this._savedSub = this._decisions.saved$.subscribe(({ recordId }) => {
            if (recordId === this.recordId) this._refreshAfterDecision(recordId);
        });

        if (this.embeddedProjectId || this.embeddedRecordId) {
            this.partOfBusiness.set(true);
            this.projectId = this.embeddedProjectId;
            this.businessRecordId = this.businessRecordId || this._route.snapshot.paramMap.get('businessRecordId') || '';
            this.recordId = this.embeddedRecordId;
            this._loadCurrentRecord();
            return;
        }

        this._routeSub = combineLatest([this._route.paramMap, this._route.queryParamMap]).subscribe(
            ([params, queryParams]) => {
                const nextProjectId = params.get('projectId') || '';
                const nextRecordId = params.get('appRegistrationId') || params.get('recordId') || '';
                this.businessRecordId = params.get('businessRecordId') || this.businessRecordId || '';
                this.partOfBusiness.set(!!this.businessRecordId);
                const inQueue = queryParams.get('from') === 'review-queue';
                this.fromReviewQueue.set(inQueue);
                if (inQueue) {
                    this.queueItems.set(this._readQueueSnapshot());
                } else {
                    this.queueItems.set([]);
                }

                if (!nextProjectId || !nextRecordId) {
                    this._router.navigate([this.businessRecordId ? '/smart-business/projects' : '/smart-enroll/projects']);
                    return;
                }

                const changed = nextProjectId !== this.projectId || nextRecordId !== this.recordId;
                this.projectId = nextProjectId;
                this.recordId = nextRecordId;
                if (changed || !this.record()) {
                    this._loadCurrentRecord();
                }
            }
        );
    }

    private _loadCurrentRecord(): void {
        this._sub?.unsubscribe();
        this._observer?.disconnect();
        this.loading.set(true);
        this.errorKey.set(null);
        this._cdr.markForCheck();

        this._sub = forkJoin({
            project: this._projectsService.getProject(this.projectId).pipe(catchError(() => of(null))),
            record: this._projectsService.getAppRegistration(this.recordId),
        }).subscribe({
            next: ({ project, record }) => {
                if (!record) {
                    this.errorKey.set('smartEnrollProjects.recordDetail.loadError');
                    this.loading.set(false);
                    return;
                }
                const recProjectRaw = record.project as unknown;
                const recProject =
                    typeof recProjectRaw === 'object' && recProjectRaw !== null && '_id' in recProjectRaw
                        ? String((recProjectRaw as { _id: unknown })._id)
                        : (recProjectRaw as string | undefined);
                if (recProject && recProject !== this.projectId) {
                    this.errorKey.set('smartEnrollProjects.recordDetail.wrongProject');
                    this.loading.set(false);
                    return;
                }
                this.project.set(project);
                this.record.set(record);
                this._initOcr(record);
                this.loadEraseAccess();
                this.loading.set(false);
                this._cdr.markForCheck();
                queueMicrotask(() => this._setupScrollSpy());
            },
            error: () => {
                this.errorKey.set('smartEnrollProjects.recordDetail.loadError');
                this.loading.set(false);
            },
        });
    }

    ngOnDestroy(): void {
        this._sub?.unsubscribe();
        this._routeSub?.unsubscribe();
        this._savedSub?.unsubscribe();
        this._observer?.disconnect();
        document.body.classList.remove('has-decision-bar');
    }

    /** Waits for the undo, and in the queue moves on to the next sign-up at once. */
    decide(status: ReviewDecisionStatus): void {
        const r = this.record();
        if (!r?._id) return;

        const inQueue = this.fromReviewQueue();
        const queueBefore = this.queueItems();
        const commands = ['/smart-enroll/projects', this.projectId, 'records', r._id];

        this._decisions.decide({
            recordId: r._id,
            name: this.displayName(r),
            status,
            reopen: () => {
                if (inQueue) this._saveQueueSnapshot(queueBefore);
                void this._router.navigate(commands, inQueue ? { queryParams: { from: 'review-queue' } } : {});
            },
        });

        if (inQueue) this._advanceQueueAfterResolve(r._id);
    }

    askNewPhoto(): void {
        const r = this.record();
        if (!r?._id) return;

        const faceOpen = this.stepState('compare') === 'error' || this.manualReasons().some(({ key }) => key.endsWith('livenessFailed'));
        const info = (r.informationValidation ?? {}) as { email?: string };

        this._dialog
            .open<NewPhotoDialogComponent, NewPhotoDialogData, NewPhotoDialogResult>(NewPhotoDialogComponent, {
                width: '520px',
                maxWidth: '92vw',
                data: {
                    recordId: r._id,
                    name: this.displayName(r),
                    email: r.email || info.email || '',
                    suggested: faceOpen ? 'liveness' : 'document',
                    hasSelfie: !!r.biometricValidation || !!r.failedBiometricValidations?.length,
                },
            })
            .afterClosed()
            .subscribe((result) => {
                if (!result) return;
                if (result.sent) {
                    this._snackBar.open(
                        this._transloco.translate(`smartEnrollProjects.review.newPhoto.done.${result.sent}`, {
                            name: this.displayName(r),
                        }),
                        'OK',
                        { duration: 6000 }
                    );
                }
                if (result.sent && this.fromReviewQueue()) this._advanceQueueAfterResolve(r._id);
                else this._refreshAfterDecision(r._id);
            });
    }

    /** The record as the server has it now. If it can't be read, the page asks to load it again. */
    private _refreshAfterDecision(id: string): void {
        this._projectsService.getAppRegistration(id).subscribe({
            next: (record) => {
                if (!record || this.recordId !== id) return;
                this.record.set(record);
                this._initOcr(record);
                this._cdr.markForCheck();
            },
            error: () => {
                if (this.recordId === id) this.errorKey.set('smartEnrollProjects.recordDetail.loadError');
            },
        });
    }

    queuePosition(): number {
        const idx = this.queueItems().findIndex((item) => item.recordId === this.recordId);
        return idx >= 0 ? idx + 1 : 0;
    }

    prevQueueItem(): { projectId: string; recordId: string; title: string } | null {
        const list = this.queueItems();
        const idx = list.findIndex((item) => item.recordId === this.recordId);
        return idx > 0 ? list[idx - 1] : null;
    }

    nextQueueItem(): { projectId: string; recordId: string; title: string } | null {
        const list = this.queueItems();
        const idx = list.findIndex((item) => item.recordId === this.recordId);
        return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    }

    goToQueueItem(item: { projectId: string; recordId: string } | null): void {
        if (!item) return;
        void this._router.navigate(['/smart-enroll/projects', item.projectId, 'records', item.recordId], {
            queryParams: { from: 'review-queue' },
        });
    }

    private _readQueueSnapshot(): Array<{ projectId: string; recordId: string; title: string }> {
        try {
            const raw = sessionStorage.getItem(this._queueStorageKey);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed.filter(
                (entry) =>
                    entry &&
                    typeof entry.projectId === 'string' &&
                    typeof entry.recordId === 'string' &&
                    typeof entry.title === 'string'
            );
        } catch {
            return [];
        }
    }

    private _saveQueueSnapshot(items: Array<{ projectId: string; recordId: string; title: string }>): void {
        try {
            sessionStorage.setItem(this._queueStorageKey, JSON.stringify(items));
        } catch {
            // Ignore storage errors
        }
    }

    private _advanceQueueAfterResolve(resolvedRecordId: string): void {
        const list = this.queueItems();
        const idx = list.findIndex((item) => item.recordId === resolvedRecordId);
        const remaining = list.filter((item) => item.recordId !== resolvedRecordId);
        this.queueItems.set(remaining);
        this._saveQueueSnapshot(remaining);
        const nextItem = idx >= 0 ? remaining[idx] || remaining[idx - 1] || null : remaining[0] || null;
        if (nextItem) {
            this.goToQueueItem(nextItem);
        } else {
            void this._router.navigate(['/smart-enroll/review-queue']);
        }
    }

    goBack(): void {
        if (this.backToBusinessRecord.observed) {
            this.backToBusinessRecord.emit();
            return;
        }
        if (this.businessRecordId) {
            this._router.navigate(['/smart-business/projects', this.projectId, 'records', this.businessRecordId]);
            return;
        }
        if (this.fromReviewQueue()) {
            this._router.navigate(['/smart-enroll/review-queue']);
            return;
        }
        this._router.navigate(['/smart-enroll/projects', this.projectId, 'records']);
    }

    goProjects(): void {
        if (this.businessRecordId || this.backToBusinessRecord.observed) {
            this._router.navigate(['/smart-business/projects']);
            return;
        }
        this._router.navigate(['/smart-enroll/projects']);
    }

    toggleDevView(): void {
        this.devView.update((v) => !v);
    }

    /**
     * Per-card payloads for the Dev view. The top-level `record` card hides the heavy nested
     * objects that already render in their own cards so the dump stays readable.
     */
    devSections(): { key: string; value: unknown }[] {
        const r = this.record();
        if (!r) return [];

        const nestedKeys = new Set<string>([
            'informationValidation',
            'consentSession',
            'emailValidation',
            'phoneValidation',
            'documentValidation',
            'documentFace',
            'failedDocumentValidations',
            'biometricValidation',
            'failedBiometricValidations',
            'face',
            'person',
            'compareFaceVerification',
            'projectFlow',
        ]);

        const rAny = r as unknown as Record<string, unknown>;
        const recordSummary: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(rAny)) {
            if (nestedKeys.has(key)) continue;
            recordSummary[key] = value;
        }

        const sections: { key: string; value: unknown }[] = [
            { key: 'record', value: recordSummary },
            { key: 'informationValidation', value: r.informationValidation ?? null },
            { key: 'consentSession', value: r.consentSession ?? null },
            { key: 'emailValidation', value: r.emailValidation ?? null },
            { key: 'phoneValidation', value: r.phoneValidation ?? null },
            { key: 'documentValidation', value: r.documentValidation ?? null },
            { key: 'documentFace', value: r.documentFace ?? null },
            { key: 'failedDocumentValidations', value: r.failedDocumentValidations ?? [] },
            { key: 'biometricValidation', value: r.biometricValidation ?? null },
            { key: 'failedBiometricValidations', value: r.failedBiometricValidations ?? [] },
            { key: 'face', value: rAny['face'] ?? null },
            { key: 'person', value: rAny['person'] ?? null },
            { key: 'compareFaceVerification', value: r.compareFaceVerification ?? null },
            { key: 'projectFlow', value: r.projectFlow ?? null },
            { key: 'project', value: this.project() },
        ];

        return sections.filter((section) => section.value !== null && section.value !== undefined);
    }

    devSectionTitle(key: string): string {
        const tk = `smartEnrollProjects.recordDetail.devView.section.${key}`;
        const translated = this._transloco.translate(tk);
        if (!translated || translated === tk) return key;
        return translated;
    }

    copyJson(value: unknown): void {
        try {
            const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
            this._clipboard.copy(text);
            this._snackBar.open(
                this._transloco.translate('smartEnrollProjects.recordDetail.devView.copied'),
                'OK',
                { duration: 2000 }
            );
        } catch {
            // Stringification can throw on circular structures; surface a friendly notice instead.
            this._snackBar.open(
                this._transloco.translate('smartEnrollProjects.recordDetail.devView.copyError'),
                'OK',
                { duration: 2500 }
            );
        }
    }

    devApiHintDisabled(sectionKey: string, value: unknown): boolean {
        if (sectionKey === 'failedDocumentValidations' || sectionKey === 'failedBiometricValidations') {
            return !Array.isArray(value) || value.length === 0;
        }
        return false;
    }

    openDevApiHint(sectionKey: string, value: unknown): void {
        const r = this.record();
        if (!r?._id) return;

        const i18n: DevApiHintI18n = {
            headers: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintHeadersBlock'),
            populatesExplainer: this._transloco.translate(
                'smartEnrollProjects.recordDetail.devView.apiHintPopulatesExplainer',
            ),
            noDirectCompare: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintCompareNoDirect'),
            compareFallback: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintCompareFallback'),
            emptyList: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintEmptyList'),
            noId: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintNoId'),
            webhookNote: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintWebhookNote'),
            resumeNote: this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintResumeNote'),
        };

        const body = buildDevApiHintBody(sectionKey, value, {
            recordId: r._id,
            project: this.project(),
            apiBase: environment.apiUrl,
            populates: APP_REGISTRATION_DETAIL_POPULATES,
            i18n,
            moreUrlsLabel: (count: number) =>
                this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintArrayMore', { count }),
        });

        const title = this._transloco.translate('smartEnrollProjects.recordDetail.devView.apiHintTitle', {
            section: this.devSectionTitle(sectionKey),
        });

        this._dialog.open(DevApiHintDialogComponent, {
            data: { title, body },
            width: '640px',
            maxWidth: '92vw',
            panelClass: 'dev-api-hint-dialog-panel',
        });
    }

    openWebhookEventsApiHint(): void {
        this.openDevApiHint('webhookEvents', null);
    }

    /**
     * Opens a fullscreen-style dialog to inspect a document or portrait image at higher zoom.
     */
    openImagePreview(imageSrc: SafeUrl | string, titleKey?: string): void {
        if (imageSrc === '' || imageSrc == null) return;
        const title = titleKey ? this._transloco.translate(titleKey) : undefined;
        this._dialog.open(ImagePreviewDialogComponent, {
            data: { imageSrc, title },
            panelClass: 'image-preview-dialog-panel',
            width: '100%',
            maxWidth: '100vw',
            maxHeight: '100vh',
            height: '100%',
        });
    }

    /**
     * Explains the capture rules the engine enforces, highlighting the one a given attempt broke.
     *
     * @param attempt the failed attempt to diagnose, or null for the general reference
     */
    openCaptureRequirements(attempt?: FailedBiometricAttempt | null): void {
        const data: CaptureRequirementsDialogData = {
            reason: attempt?.reasonKey ?? null,
            scorePercent: attempt?.scorePercent ?? null,
            thresholdPercent: this.livenessThresholdPercent(),
        };

        this._dialog.open(CaptureRequirementsDialogComponent, {
            data,
            width: '560px',
            maxWidth: '92vw',
            panelClass: 'capture-requirements-dialog-panel',
        });
    }

    /**
     * Login rows are app logins, not app registrations, so they have no erase route.
     */
    showManualErase(): boolean {
        const record = this.record();
        if (!record) return false;
        const flow = record.projectFlow as { type?: string } | undefined;
        return flow?.type !== 'login';
    }

    /**
     * Uses the project already loaded on this page, then the cached account setting.
     */
    loadEraseAccess(): void {
        const project = this.project();
        this.eraseAccessLoading.set(true);
        this._retention
            .resolveAllowManualDelete({
                projectId: this.projectId,
                projectRetention: project?.dataRetention ?? null,
                projectRetentionLoaded: project != null,
            })
            .pipe(finalize(() => this.eraseAccessLoading.set(false)))
            .subscribe((allowed) => this.allowManualDelete.set(allowed));
    }

    /** Asks, then erases stored data for this enrollee and reloads the purged view. */
    confirmEraseData(): void {
        const record = this.record();
        if (!record?._id || this.eraseLoading() || this.eraseAccessLoading() || this.allowManualDelete() === false) return;
        if (!this.showManualErase()) return;

        this.eraseErrorKey.set(null);
        this._dialog
            .open(ScanDeleteConfirmDialogComponent, {
                width: '440px',
                data: {
                    titleKey: 'settings.dataRetention.eraseConfirmTitle',
                    messageKey: 'settings.dataRetention.eraseConfirmEnrollment',
                    cancelKey: 'settings.dataRetention.eraseConfirmCancel',
                    confirmKey: 'settings.dataRetention.eraseConfirmAction',
                },
            })
            .afterClosed()
            .subscribe((confirmed) => {
                if (!confirmed || !this.record()?._id) return;
                const id = this.record()!._id;
                this.eraseLoading.set(true);
                this._retention
                    .eraseAppRegistrationData(id)
                    .pipe(finalize(() => this.eraseLoading.set(false)))
                    .subscribe({
                        next: () => {
                            this._snackBar.open(this._transloco.translate('settings.dataRetention.eraseSuccess'), undefined, {
                                duration: 4000,
                            });
                            this.reloadRecord(id);
                        },
                        error: (err: unknown) => this.showEraseError(err),
                    });
            });
    }

    confirmDeleteRecord(): void {
        const r = this.record();
        if (!r?._id || this.deleteLoading()) return;

        this.deleteErrorKey.set(null);
        this._dialog
            .open(ScanDeleteConfirmDialogComponent, {
                width: '400px',
                data: {
                    titleKey: 'smartEnrollProjects.recordDetail.deleteEnrollmentTitle',
                    messageKey: 'smartEnrollProjects.recordDetail.deleteEnrollmentMessage',
                    cancelKey: 'smartEnrollProjects.recordDetail.deleteEnrollmentCancel',
                    confirmKey: 'smartEnrollProjects.recordDetail.deleteEnrollmentConfirm',
                },
            })
            .afterClosed()
            .subscribe((confirmed) => {
                if (!confirmed) return;
                this.deleteLoading.set(true);
                this._cdr.markForCheck();
                const isLogin = (r.projectFlow as { type?: string } | undefined)?.type === 'login';
                const req = isLogin
                    ? this._projectsService.deleteAppLogin(r._id)
                    : this._projectsService.deleteAppRegistration(r._id);
                req
                    .pipe(
                        finalize(() => {
                            this.deleteLoading.set(false);
                            this._cdr.markForCheck();
                        })
                    )
                    .subscribe({
                        next: () => this._router.navigate(['/smart-enroll/projects', this.projectId, 'records']),
                        error: () => {
                            this.deleteErrorKey.set('smartEnrollProjects.recordDetail.deleteEnrollmentError');
                        },
                    });
            });
    }

    private reloadRecord(id: string): void {
        this._projectsService.getAppRegistration(id).subscribe({
            next: (record) => {
                if (!record) return;
                this.record.set(record);
                this._initOcr(record);
                this._cdr.markForCheck();
            },
            error: () => {
                this.eraseErrorKey.set('settings.dataRetention.eraseRefreshFailed');
                this._snackBar.open(this._transloco.translate('settings.dataRetention.eraseRefreshFailed'), undefined, {
                    duration: 5000,
                });
            },
        });
    }

    private showEraseError(err: unknown): void {
        const key = manualEraseErrorKey(err);
        if (key === 'settings.dataRetention.eraseDisabled') this.allowManualDelete.set(false);
        this.eraseErrorKey.set(key);
        this._snackBar.open(this._transloco.translate(key), undefined, { duration: 5000 });
    }

    canResendLink(): boolean {
        const r = this.record();
        if (!r?._id) return false;
        if (!r.status) return true;
        return !this._resendForbiddenStatuses.has(r.status);
    }

    openResumeHelpDialog(): void {
        this._dialog.open(EnrollResumeHelpDialogComponent, {
            width: '560px',
            maxWidth: '92vw',
            panelClass: 'enroll-resume-help-dialog-panel',
        });
    }

    openResendLinkDialog(): void {
        const r = this.record();
        if (!r?._id) return;
        this._dialog
            .open(EnrollResendLinkDialogComponent, {
                width: '500px',
                data: { record: r },
            })
            .afterClosed()
            .subscribe((result: EnrollResendLinkDialogResult | undefined) => {
                if (!result?.success) return;
                const key = result.emailSent
                    ? 'smartEnrollProjects.recordDetail.resendSuccessEmail'
                    : 'smartEnrollProjects.recordDetail.resendSuccessCopied';
                this._snackBar.open(this._transloco.translate(key), 'OK', { duration: 3000 });
            });
    }

    /**
     * Opens the resolve/override dialog. `preselected` is set from the primary triage buttons
     * (shown when the record needs manual verification); omitted, it opens as a generic
     * "Override status" correction affordance available regardless of current status.
     */
    openResolveDialog(preselected?: ResolvableAppRegistrationStatus): void {
        const r = this.record();
        if (!r?._id) return;
        this._decisions.cancel(r._id);

        this._dialog
            .open(ResolveStatusDialogComponent, {
                width: '520px',
                maxWidth: '92vw',
                maxHeight: '90vh',
                data: { record: r, preselected } as ResolveStatusDialogData,
            })
            .afterClosed()
            .subscribe((result: ResolveStatusDialogResult | undefined) => {
                if (!result?.success) return;

                // The answer to the save holds ids instead of the ID, the photos and the form.
                this._refreshAfterDecision(r._id);

                this._snackBar.open(
                    this._transloco.translate('smartEnrollProjects.recordDetail.resolveDialog.success', {
                        status: this.statusLabel(result.status),
                    }),
                    'OK',
                    { duration: 4000 }
                );

                this._eventsPanel?.refresh();
                if (this.fromReviewQueue()) {
                    this._advanceQueueAfterResolve(r._id);
                }
            });
    }

    /** Opens the override dialog on the opposite of what was decided. */
    changeDecision(): void {
        this.openResolveDialog(this.outcome()?.approved ? 'FAILED' : 'COMPLETED');
    }

    /** Reviewer-facing display name from a populated (or bare id) client/staff ref. */
    private _reviewerDisplayName(entry: ManualReviewLogEntry): string {
        return (
            this._reviewerName(entry) ||
            this._transloco.translate('smartEnrollProjects.recordDetail.reviewHistory.unknownReviewer')
        );
    }

    private _reviewerName(entry: ManualReviewLogEntry): string {
        const client = entry.reviewedByClient;
        const staff = entry.reviewedByStaff;
        const ref = (typeof staff === 'object' && staff) || (typeof client === 'object' && client) || null;
        return ref?.name || ref?.email || '';
    }

    /** Formatted rows for the "Review history" list, most recent first. */
    manualReviewRows(): { status: string; reviewer: string; date: string; note?: string }[] {
        const entries = this.record()?.manualReviewLog ?? [];
        return [...entries]
            .reverse()
            .map((entry) => ({
                status: this.statusLabel(entry.newStatus),
                reviewer: this._reviewerDisplayName(entry),
                date: this.formatDate(entry.createdAt),
                note: entry.note?.trim() || undefined,
            }));
    }

    /**
     * Extract the user's real full name (not email/phone fallback) for PDF export filenames.
     */
    private _exportCandidateName(r: AppRegistrationDetail): string | null {
        const iv = r.informationValidation as Record<string, unknown> | null | undefined;
        const full = iv?.['fullName'];
        if (typeof full === 'string' && full.trim()) return full.trim();
        const parts = [iv?.['firstName'], iv?.['lastName']].filter(
            (x): x is string => typeof x === 'string' && x.trim().length > 0
        );
        if (parts.length) return parts.join(' ');
        const personName = (r.person as { name?: string } | null | undefined)?.name;
        if (typeof personName === 'string' && personName.trim()) return personName.trim();
        return null;
    }

    /**
     * Request the backend-rendered CV PDF and download it via a temporary blob URL.
     */
    downloadCv(): void {
        const r = this.record();
        if (!r?._id || this.exportLoading()) return;
        this.exportLoading.set(true);
        this._cdr.markForCheck();
        this._projectsService
            .exportAppRegistrationCV(r._id, this._currentLanguage(), this._exportCandidateName(r))
            .pipe(
                finalize(() => {
                    this.exportLoading.set(false);
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: ({ blob, filename }) => {
                    const url = URL.createObjectURL(blob);
                    const anchor = document.createElement('a');
                    anchor.href = url;
                    anchor.download = filename;
                    document.body.appendChild(anchor);
                    anchor.click();
                    document.body.removeChild(anchor);
                    URL.revokeObjectURL(url);
                    this._snackBar.open(
                        this._transloco.translate('smartEnrollProjects.recordDetail.exportCvSuccess'),
                        'OK',
                        { duration: 3000 }
                    );
                },
                error: () => {
                    this._snackBar.open(
                        this._transloco.translate('smartEnrollProjects.recordDetail.exportCvError'),
                        'OK',
                        { duration: 4000 }
                    );
                },
            });
    }

    /**
     * Email the CV PDF to the registration's email (server-side default) or, when missing,
     * notify the user that no recipient is on file.
     */
    emailCv(): void {
        const r = this.record();
        if (!r?._id || this.exportLoading()) return;
        const iv = (r.informationValidation ?? {}) as Record<string, unknown>;
        const email = typeof iv['email'] === 'string' ? (iv['email'] as string) : '';
        if (!email) {
            this._snackBar.open(
                this._transloco.translate('smartEnrollProjects.recordDetail.resendNoEmail'),
                'OK',
                { duration: 3000 }
            );
            return;
        }
        this.exportLoading.set(true);
        this._cdr.markForCheck();
        this._projectsService
            .emailAppRegistrationCV(r._id, { recipients: [email], language: this._currentLanguage() })
            .pipe(
                finalize(() => {
                    this.exportLoading.set(false);
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: () => {
                    this._snackBar.open(
                        this._transloco.translate('smartEnrollProjects.recordDetail.exportCvEmailSuccess'),
                        'OK',
                        { duration: 3000 }
                    );
                },
                error: () => {
                    this._snackBar.open(
                        this._transloco.translate('smartEnrollProjects.recordDetail.exportCvEmailError'),
                        'OK',
                        { duration: 4000 }
                    );
                },
            });
    }

    private _currentLanguage(): string {
        const lang = this._transloco.getActiveLang();
        const supported = new Set(['en', 'es', 'fr', 'pt', 'ja', 'ko', 'zh']);
        return supported.has(lang) ? lang : 'en';
    }

    scrollToStep(step: StepId): void {
        const el = document.getElementById(`step-${step}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    formatDate(iso?: string | null, short = false): string {
        if (!iso) return '—';
        const dt = DateTime.fromISO(iso);
        if (!dt.isValid) return iso;
        return short ? dt.toFormat('HH:mm') : dt.toFormat('MMM dd, yyyy HH:mm');
    }

    /** Consent card uses DD/MM/YYYY, HH:mm as specified in product spec */
    formatConsentDate(iso?: string | null): string {
        if (!iso) return '—';
        const dt = DateTime.fromISO(iso);
        if (!dt.isValid) return iso;
        return dt.toFormat('dd/MM/yyyy, HH:mm');
    }

    /** Consent is recorded at app registration creation; prefer stored session, else createdAt. */
    consentAcceptedAt(r: AppRegistrationDetail | null): string | null {
        if (!r) return null;
        const cs = this.consentSession(r);
        if (cs?.acceptedAt) return cs.acceptedAt;
        if (cs?.createdAt) return cs.createdAt;
        return r.createdAt ?? null;
    }

    hasConsentProof(r: AppRegistrationDetail | null): boolean {
        return this.consentAcceptedAt(r) != null;
    }

    consentSession(r: AppRegistrationDetail | null): ConsentSessionDetail | null {
        const cs = r?.consentSession;
        if (!cs || typeof cs !== 'object') return null;
        return cs as ConsentSessionDetail;
    }

    hasConsentSession(r: AppRegistrationDetail | null): boolean {
        return this.consentSession(r) != null;
    }

    showConsentStep(): boolean {
        if (this.hasConsentProof(this.record())) return true;
        const p = this.project();
        return !!(p?.privacyUrl || p?.termsAndConditionsUrl);
    }

    visibleSteps(): StepId[] {
        return STEP_ORDER.filter((step) => step !== 'consent' || this.showConsentStep());
    }

    consentPrivacyUrl(r: AppRegistrationDetail | null): string {
        const cs = this.consentSession(r);
        if (cs?.privacyPolicyUrl) return cs.privacyPolicyUrl;
        return this.project()?.privacyUrl || '';
    }

    consentTermsUrl(r: AppRegistrationDetail | null): string {
        const cs = this.consentSession(r);
        if (cs?.termsAndConditionsUrl) return cs.termsAndConditionsUrl;
        return this.project()?.termsAndConditionsUrl || '';
    }

    displayName(r: AppRegistrationDetail | null): string {
        if (!r) return '—';
        const iv = r.informationValidation as Record<string, unknown> | null | undefined;
        if (!iv) return r.email || r.phone || '—';
        const full = iv['fullName'];
        if (typeof full === 'string' && full.trim()) return full;
        const first = iv['firstName'];
        const last = iv['lastName'];
        const parts = [first, last].filter((x) => typeof x === 'string' && (x as string).trim());
        return parts.length ? parts.join(' ') : r.email || r.phone || '—';
    }

    informationRows(r: AppRegistrationDetail | null): { key: string; value: string }[] {
        const iv = r?.informationValidation as Record<string, unknown> | null | undefined;
        if (!iv) return [];
        const rows: { key: string; value: string }[] = [];
        for (const [key, raw] of Object.entries(iv)) {
            if (key.startsWith('$') || key.startsWith('_')) continue;
            if (SKIP_INFO_KEYS.has(key) || HIDDEN_INFORMATION_KEYS.has(key)) continue;
            if (raw == null || raw === '' || typeof raw === 'object' || typeof raw === 'function') continue;
            rows.push({ key, value: this._formatInformationValue(key, raw) });
        }
        return rows.sort((a, b) => a.key.localeCompare(b.key));
    }

    /**
     * IDs, IP, user agent, timestamps, and validation snapshot fields — separate from signup answers.
     */
    technicalMetadataRows(r: AppRegistrationDetail | null): { key: string; value: string }[] {
        if (!r) return [];
        const out: { key: string; value: string }[] = [];
        const iv = r.informationValidation as Record<string, unknown> | null | undefined;

        const pushScalar = (key: string, raw: unknown) => {
            if (raw == null || raw === '') return;
            if (typeof raw === 'object') return;
            out.push({ key, value: this._formatInformationValue(key, raw) });
        };

        const emitted = new Set<string>();

        const tryPushIv = (key: string) => {
            if (!iv || !Object.prototype.hasOwnProperty.call(iv, key)) return;
            const raw = iv[key];
            if (raw == null || raw === '' || typeof raw === 'object') return;
            out.push({ key, value: this._formatInformationValue(key, raw) });
            emitted.add(key);
        };

        if (iv) {
            for (const key of TECHNICAL_METADATA_KEY_ORDER) {
                tryPushIv(key);
            }
            for (const key of Object.keys(iv).sort()) {
                if (
                    emitted.has(key) ||
                    SKIP_INFO_KEYS.has(key) ||
                    NAME_MATCH_SNAPSHOT_KEYS.has(key) ||
                    !HIDDEN_INFORMATION_KEYS.has(key)
                ) {
                    continue;
                }
                tryPushIv(key);
            }
        }

        if (r._id) {
            pushScalar('registrationRecordId', r._id);
        }
        if (r.createdAt) {
            pushScalar('recordCreatedAt', r.createdAt);
        }
        if (r.updatedAt) {
            pushScalar('recordUpdatedAt', r.updatedAt);
        }
        if (r.status != null && r.status !== '') {
            const ivStatus = iv && typeof iv['status'] === 'string' ? iv['status'] : null;
            if (String(r.status) !== ivStatus) {
                pushScalar('registrationStatus', r.status);
            }
        }

        return out;
    }

    /** Long values that read better full-width in the 2-column grid */
    technicalRowFullWidth(key: string): boolean {
        return key === 'userAgent' || key === 'requestId' || key === 'correlationId';
    }

    /**
     * Uses Transloco when a key exists; otherwise a readable title from the property name.
     * Signup forms carry customer-defined fields, so misses are normal: the dictionary is read
     * directly instead of via translate() to keep the missing-key handler from logging them.
     */
    fieldLabel(key: string): string {
        const lang = this._transloco.getActiveLang();
        const cacheKey = `${lang}|${key}`;
        const cached = this._fieldLabelCache.get(cacheKey);
        if (cached) return cached;

        const dictionary = this._transloco.getTranslation(lang) as Record<string, unknown> | undefined;
        const translated = dictionary?.[`smartEnrollProjects.recordDetail.field.${key}`];

        if (typeof translated === 'string' && translated.trim()) {
            this._fieldLabelCache.set(cacheKey, translated);
            return translated;
        }

        // Not cached: the dictionary may still be loading on first render.
        return this._humanizeFieldKey(key);
    }

    private _humanizeFieldKey(key: string): string {
        let s = key.replace(/_/g, ' ');
        s = s.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
        s = s.replace(/([a-zA-Z])([0-9])/g, '$1 $2');
        s = s.replace(/([0-9])([a-zA-Z])/g, '$1 $2');
        s = s.trim();
        if (!s) return key;
        return s.replace(/\b\w/g, (ch) => ch.toUpperCase());
    }

    private _formatInformationValue(key: string, raw: unknown): string {
        if (typeof raw === 'boolean') {
            return raw
                ? this._transloco.translate('smartEnrollProjects.recordDetail.boolYes')
                : this._transloco.translate('smartEnrollProjects.recordDetail.boolNo');
        }
        const s = String(raw);
        if (/Percentage$/i.test(key) && s !== '' && !Number.isNaN(Number(s))) {
            return `${s}%`;
        }
        const isDateKey =
            /At$/i.test(key) || key === 'dateOfBirth' || key === 'birthDate' || key === 'documentExpirationDate';
        if (isDateKey) {
            const dt = DateTime.fromISO(s);
            if (dt.isValid) return dt.toFormat('MMM dd, yyyy HH:mm');
        }
        return s;
    }

    sanitizeBase64(data: string): SafeUrl | string {
        const cleaned = String(data || '').replace(/^data:.*;base64,/, '').trim();
        const candidate = `data:image/jpeg;base64,${cleaned}`;
        if (!cleaned || !isSafeRasterImageDataUrl(candidate)) return '';
        return this._sanitizer.bypassSecurityTrustUrl(candidate);
    }

    trustHttpUrl(url: string | undefined | null): SafeUrl | string {
        if (!url || !isSafeRasterImageDataUrl(url)) return '';
        return this._sanitizer.bypassSecurityTrustUrl(url.trim());
    }

    /**
     * IdentityImage populates use `base64` (client-panel); some paths may expose `url`.
     * Falls back to `biometricValidation.face` when top-level `face` is missing.
     */
    enrollmentSelfieFace(r: AppRegistrationDetail | null): { base64?: string; url?: string } | null {
        return pickEnrollmentFaceMedia(r);
    }

    hasEnrollmentSelfie(r: AppRegistrationDetail | null): boolean {
        const f = this.enrollmentSelfieFace(r);
        return !!(f && (f.base64 || f.url));
    }

    enrollmentSelfieSrc(r: AppRegistrationDetail | null): SafeUrl | string {
        const f = this.enrollmentSelfieFace(r);
        if (!f) return '';
        if (f.base64) return this.sanitizeBase64(f.base64);
        if (f.url) return this.trustHttpUrl(f.url);
        return '';
    }

    hasDocumentFace(r: AppRegistrationDetail | null): boolean {
        const df = r?.documentFace as { base64?: string; url?: string } | null | undefined;
        return !!(df && (df.base64 || df.url));
    }

    documentFaceSrc(r: AppRegistrationDetail | null): SafeUrl | string {
        const df = r?.documentFace as { base64?: string; url?: string } | null | undefined;
        if (!df) return '';
        if (df.base64) return this.sanitizeBase64(df.base64);
        if (df.url) return this.trustHttpUrl(df.url);
        return '';
    }

    isRecordFaceNoStorage(r: AppRegistrationDetail | null): boolean {
        return isFaceNoStorage(r, this.project()?.dataRetention);
    }

    isRecordFacePurged(r: AppRegistrationDetail | null): boolean {
        return isFacePurged(r);
    }

    isRecordDocNoStorage(r: AppRegistrationDetail | null): boolean {
        return isDocNoStorage(r, this.project()?.dataRetention);
    }

    isRecordDocPurged(r: AppRegistrationDetail | null): boolean {
        return isDocPurged(r);
    }

    isRecordRescanRequired(r: AppRegistrationDetail | null): boolean {
        return requiresDocumentRescan(r);
    }

    retentionNotice(r: AppRegistrationDetail | null): RecordRetentionNotice | null {
        return recordRetentionNotice(r, this.project()?.dataRetention);
    }

    showNameMatch(): boolean {
        return showNameVerificationSection(this.project(), this.record());
    }

    /**
     * Name-match metrics for one source — same split as client-panel
     * (`documentValidation` = gov vs OCR/scan, `informationValidation` = gov vs form).
     */
    nameMatchColumn(r: AppRegistrationDetail | null, source: 'document' | 'information'): NameMatchColumn {
        const performed = isNameVerificationPerformed(r);

        // Until the government lookup completes, every field is still its schema default
        // (`0` / `false`); reporting those would read as a measured 0% mismatch.
        if (!performed) {
            return {
                performed: false,
                firstNameMatchPercentage: null,
                lastNameMatchPercentage: null,
                fullNameMatchPercentage: null,
                namesMatch: null,
            };
        }

        const obj =
            source === 'document'
                ? (r?.documentValidation as Record<string, unknown> | undefined)
                : (r?.informationValidation as Record<string, unknown> | undefined);

        const pickNum = (k: string): number | null => {
            if (!obj || !Object.prototype.hasOwnProperty.call(obj, k)) return null;
            const x = obj[k];
            if (x === undefined || x === null || x === '') return null;
            const n = Number(x);
            return Number.isFinite(n) ? n : null;
        };

        const pickBool = (k: string): boolean | null => {
            if (!obj || !Object.prototype.hasOwnProperty.call(obj, k)) return null;
            const raw = obj[k];
            if (raw === undefined || raw === null || raw === '') return null;
            if (typeof raw === 'boolean') return raw;
            if (raw === 'true') return true;
            if (raw === 'false') return false;
            return null;
        };

        return {
            performed: true,
            firstNameMatchPercentage: pickNum('firstNameMatchPercentage'),
            lastNameMatchPercentage: pickNum('lastNameMatchPercentage'),
            fullNameMatchPercentage: pickNum('fullNameMatchPercentage'),
            // The backend never writes `namesMatch` on informationValidation, so a stored
            // `false` there would always read as "No" regardless of the percentages.
            namesMatch: source === 'document' ? pickBool('namesMatch') : null,
        };
    }

    /** True if this source has any name-match field (used to show a sub-column without the flow flag) */
    nameMatchColumnHasData(column: NameMatchColumn): boolean {
        return (
            column.firstNameMatchPercentage != null ||
            column.lastNameMatchPercentage != null ||
            column.fullNameMatchPercentage != null ||
            column.namesMatch != null
        );
    }

    /** Failed liveness attempts, newest last, with score, decoded reason and captured frame. */
    failedBiometricAttempts(): FailedBiometricAttempt[] {
        return buildFailedBiometricAttempts(this.record());
    }

    /** Failed document scans with the reason, the detected type and whatever OCR was captured. */
    failedDocumentAttempts(): FailedDocumentAttempt[] {
        return buildFailedDocumentAttempts(this.record());
    }

    /**
     * Type, category, country and status of the accepted scan. Shown because a reviewer cannot
     * judge a skipped name check or a low match without knowing what the scan decided the
     * document was.
     */
    documentSummaryFields(): { key: string; value: string }[] {
        const docVal = this.record()?.documentValidation as Record<string, unknown> | null | undefined;

        if (!docVal) return [];

        const fields: { key: string; value: string }[] = [];

        for (const key of ['documentType', 'documentCategory', 'country', 'status', 'inputMethod']) {
            const value = docVal[key];

            if (typeof value === 'string' && value.trim()) {
                fields.push({ key, value: humanizeDocumentFieldValue(key, value.trim()) });
            }
        }

        return fields;
    }

    barcodeValidation(): CedulaBarcodeValidation | null {
        const extraction = (this.record()?.documentValidation as { OCRExtraction?: { barcodeValidation?: CedulaBarcodeValidation } } | null)
            ?.OCRExtraction;

        return extraction?.barcodeValidation || null;
    }

    documentClassification(): DocumentClassification | null {
        const extraction = (this.record()?.documentValidation as { OCRExtraction?: { documentClassification?: DocumentClassification } } | null)
            ?.OCRExtraction;

        return extraction?.documentClassification || null;
    }

    classificationConfidencePercent(classification: DocumentClassification | null): number {
        if (!classification || typeof classification.confidence !== 'number') return 0;
        return Math.round(classification.confidence > 1 ? classification.confidence : classification.confidence * 100);
    }

    /** Translated label for a decoded failure reason. */
    failedBiometricReasonKey(attempt: FailedBiometricAttempt): string {
        return `smartEnrollProjects.recordDetail.biometricReason.${attempt.reasonKey}`;
    }

    /**
     * Attempts spent against the flow's limit, so an abandoned record is not mistaken for one
     * that ran out of retries.
     */
    livenessAttemptUsage(): { used: number; limit: number; captures: number } {
        return livenessAttemptUsage(this.record());
    }

    /**
     * Configured liveness threshold for the failed-attempt bars. Unlike `livenessMinScorePercent`,
     * this does not require a successful validation on the record — a record with only failed
     * attempts still needs the threshold to explain the rejection.
     */
    livenessThresholdPercent(): number {
        return scoreToPercent(normalizeUnitScore(resolveLivenessMinScoreUnit(this.record())));
    }

    failedBiometricSelfieSrc(attempt: FailedBiometricAttempt): SafeUrl | string {
        if (attempt.face?.base64) return this.sanitizeBase64(attempt.face.base64);
        if (attempt.face?.url) return this.trustHttpUrl(attempt.face.url);
        return '';
    }

    /** True when the name verification has not run, so the card should say so explicitly. */
    nameVerificationPending(): boolean {
        return !isNameVerificationPerformed(this.record());
    }

    /** Plain-language skip explanation, with the detected type and country filled in. */
    nameVerificationSkip(): NameVerificationSkip | null {
        return nameVerificationSkip(this.record());
    }

    /** Name as the document scan read it, shown so the manager can judge a skipped check. */
    documentFullName(): string | null {
        return recordFullName(this.record(), 'document');
    }

    /** Name as the person typed it into the sign-up form. */
    formFullName(): string | null {
        return recordFullName(this.record(), 'form');
    }

    /** Reviewer verdict when the names were confirmed or rejected by hand. */
    manualNameDecision(): 'match' | 'mismatch' | null {
        return manualNameReviewDecision(this.record());
    }

    /** What the government registry answered, shown so the percentages below can be read in context. */
    governmentNameResponse(): GovernmentNameResponse | null {
        return governmentNameResponse(this.record());
    }

    /**
     * The registry resolves a normalized type (Panama `PA_CRP` is queried as `CCPA`), so it is
     * only worth calling out when it differs from what the scan reported.
     */
    governmentLookupTypeDiffers(): boolean {
        const resolved = this.governmentNameResponse()?.documentType;
        if (!resolved) return false;

        const docVal = this.record()?.documentValidation as { documentType?: string } | null | undefined;

        return !!docVal?.documentType && docVal.documentType !== resolved;
    }

    /** The linked document validation, which the name actions operate on. */
    private _documentValidationId(): string | null {
        const docVal = this.record()?.documentValidation as { _id?: string } | null | undefined;
        return docVal?._id ?? null;
    }

    /** True when there is a document to re-check or review names on. */
    canReviewNames(): boolean {
        return !!this._documentValidationId();
    }

    /** True when the scan stored an unknown type the reviewer can set from the catalog. */
    canSetDocumentType(): boolean {
        return this.canReviewNames() && isDocumentTypeUndetected(this.record());
    }

    /** The extracted-data tile for the scan's type, after `cleanOcrExtraction` spaces the key. */
    isOcrDocumentTypeField(key: string): boolean {
        return key === 'Document Type' || key === 'documentType';
    }

    /** Open the catalog picker so the reviewer can set a type without running the name lookup. */
    openDocumentTypeDialog(): void {
        const documentValidationId = this._documentValidationId();
        if (!documentValidationId) return;

        const docVal = this.record()?.documentValidation as { country?: string } | null | undefined;
        const data: DocumentTypeDialogData = {
            documentValidationId,
            country: docVal?.country ?? null,
        };

        this._dialog
            .open(DocumentTypeDialogComponent, {
                width: '560px',
                maxWidth: '92vw',
                maxHeight: '90vh',
                data,
            })
            .afterClosed()
            .subscribe((result: DocumentTypeDialogResult | undefined) => {
                if (!result?.success) return;
                this._refreshRecordAfterNameAction('documentTypeDialog.success');
            });
    }

    /**
     * Re-run the government name lookup. Useful after a routing fix, since records scored under
     * older routing keep their skip until someone asks for a fresh lookup.
     */
    rerunNameValidation(): void {
        const documentValidationId = this._documentValidationId();
        if (!documentValidationId || this.nameActionLoading()) return;

        this.nameActionLoading.set(true);
        this._cdr.markForCheck();

        this._projectsService
            .rerunNameValidation(documentValidationId)
            .pipe(
                finalize(() => {
                    this.nameActionLoading.set(false);
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: () => this._refreshRecordAfterNameAction('nameRerunSuccess'),
                error: (error) => {
                    const message =
                        error?.error?.message ??
                        this._transloco.translate('smartEnrollProjects.recordDetail.nameRerunError');
                    this._snackBar.open(message, 'OK', { duration: 5000 });
                },
            });
    }

    /** State of the selfie/document compare, so the card can say why there is no score. */
    compareStatus(): CompareStatus {
        return resolveCompareStatus(this.record());
    }

    /** True when re-running the compare could still change the outcome. */
    canRerunCompare(): boolean {
        return canRerunCompare(this.record());
    }

    /** Explains a missing document portrait when the scan recorded why it has none. */
    documentFaceReasonKey(): string | null {
        return documentFaceReasonKey(this.record());
    }

    /**
     * Which action the compare card offers: a plain re-run when the record already holds a
     * document portrait, or cropping one out of the scan first when it does not.
     */
    compareAction(): 'rerun' | 'extract' | null {
        if (!this.canRerunCompare()) return null;

        return this.compareStatus() === 'missingDocumentFace' ? 'extract' : 'rerun';
    }

    /**
     * Crop the portrait out of the stored scan and re-run the compare with it. This is the path
     * for a record whose onboarding client never sent one, which leaves the compare with nothing
     * to compare the selfie against.
     */
    openDocumentFaceDialog(): void {
        const record = this.record();
        if (!this.recordId || !record) return;

        const documentValidation = record.documentValidation as { url?: string; backUrl?: string } | null | undefined;

        const data: DocumentFaceDialogData = {
            appRegistrationId: this.recordId,
            frontUrl: documentValidation?.url ?? null,
            backUrl: documentValidation?.backUrl ?? null,
        };

        this._dialog
            .open(DocumentFaceDialogComponent, {
                width: '560px',
                maxWidth: '92vw',
                maxHeight: '90vh',
                data,
            })
            .afterClosed()
            .subscribe((result: DocumentFaceDialogResult | undefined) => {
                if (!result?.success) return;
                this._refreshRecordAfterNameAction('compareRerunSuccess');
            });
    }

    /**
     * Re-run the selfie/document compare against the portrait already on the record, for a compare
     * that failed or never ran.
     */
    rerunCompare(): void {
        if (!this.recordId || this.compareActionLoading()) return;

        this.compareActionLoading.set(true);
        this._cdr.markForCheck();

        this._projectsService
            .rerunCompare(this.recordId)
            .pipe(
                finalize(() => {
                    this.compareActionLoading.set(false);
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: () => this._refreshRecordAfterNameAction('compareRerunSuccess'),
                error: (error) => {
                    const message =
                        error?.error?.message ??
                        this._transloco.translate('smartEnrollProjects.recordDetail.compareRerunError');
                    this._snackBar.open(message, 'OK', { duration: 5000 });
                },
            });
    }

    /** Open the confirm / reject names dialog, pre-filled with both name sources. */
    openNameReviewDialog(preselected?: 'match' | 'mismatch'): void {
        const documentValidationId = this._documentValidationId();
        if (!documentValidationId) return;

        const docVal = this.record()?.documentValidation as
            | { documentType?: string; country?: string }
            | null
            | undefined;
        const skip = this.nameVerificationSkip();

        const data: NameReviewDialogData = {
            documentValidationId,
            documentName: this.documentFullName(),
            formName: this.formFullName(),
            documentType: docVal?.documentType ?? null,
            country: docVal?.country ?? null,
            skipReason: skip ? this._transloco.translate(skip.key, skip.params) : null,
            preselected,
        };

        this._dialog
            .open(NameReviewDialogComponent, {
                width: '560px',
                maxWidth: '92vw',
                maxHeight: '90vh',
                data,
            })
            .afterClosed()
            .subscribe((result: NameReviewDialogResult | undefined) => {
                if (!result?.success) return;
                this._refreshRecordAfterNameAction('nameReviewDialog.success');
            });
    }

    /**
     * Reload the record so the name card reflects the new verdict or score.
     * @param successKey translation key (relative to `smartEnrollProjects.recordDetail`) for the toast
     */
    private _refreshRecordAfterNameAction(successKey: string): void {
        this._snackBar.open(
            this._transloco.translate(`smartEnrollProjects.recordDetail.${successKey}`),
            'OK',
            { duration: 4000 }
        );

        this._projectsService.getAppRegistration(this.recordId).subscribe({
            next: (record) => {
                if (!record) return;
                this.record.set(record);
                this._initOcr(record);
                this._cdr.markForCheck();
            },
        });
    }

    /** When the flow enables name verification, show full grid (client-panel); else only if a column has data */
    showNameMatchPctRow(value: number | null): boolean {
        return value != null || this.showNameMatch();
    }

    /** Percent label: value, em dash when flow expects row but value missing, empty when no row */
    formatNameMatchPercent(value: number | null): string {
        if (value != null && Number.isFinite(value)) return `${value}%`;
        return this.showNameMatch() ? '—' : '';
    }

    /** Name match card: flow flag (client-panel) or snapshot on either column */
    showNameMatchCard(): boolean {
        if (this.showNameMatch()) return true;
        const r = this.record();
        const docCol = this.nameMatchColumn(r, 'document');
        const formCol = this.nameMatchColumn(r, 'information');
        return this.nameMatchColumnHasData(docCol) || this.nameMatchColumnHasData(formCol);
    }

    /** What the background check answered, or `null` when it doesn't apply. */
    readonly backgroundCheck = computed(() => summarizeBackgroundCheck(this.record()));

    manualReasons(): ManualVerificationReason[] {
        return buildManualVerificationReasons(this.record());
    }

    stepIcon(step: StepId): string {
        if (step === 'events') return 'bolt';
        const s = this.stepState(step);
        if (s === 'ok') return 'check_circle';
        if (s === 'error') return 'error';
        if (s === 'warn') return 'warning';
        if (s === 'info') return 'info';
        return 'radio_button_unchecked';
    }

    stepState(step: StepId): StepState {
        const r = this.record();
        if (!r) return 'pending';

        switch (step) {
            case 'consent':
                return this.hasConsentProof(r) ? 'ok' : 'pending';
            case 'information':
                return r.informationValidation ? 'ok' : 'pending';
            case 'email':
                return resolveOtpStepState(r, 'email');
            case 'phone':
                return resolveOtpStepState(r, 'phone');
            case 'documents':
                return resolveCaptureState(r.documentValidation, r.failedDocumentValidations);
            case 'biometrics': {
                const state = resolveCaptureState(r.biometricValidation, r.failedBiometricValidations);
                if (state !== 'ok') return state;
                // A project that keeps no selfies has nothing missing.
                const selfieExpected = !this.isRecordFaceNoStorage(r) && !this.isRecordFacePurged(r);
                return this.hasEnrollmentSelfie(r) || !selfieExpected ? 'ok' : 'warn';
            }
            case 'compare': {
                // Only a compare score can turn this green. It used to also accept the name-match
                // card being visible, which reported a passing compare on records where none had
                // ever run.
                switch (resolveCompareStatus(r)) {
                    case 'passed':
                        return 'ok';
                    case 'failed':
                        return 'error';
                    case 'notRun':
                    case 'missingDocumentFace':
                        return 'warn';
                    default:
                        return 'pending';
                }
            }
            case 'verdict': {
                const st = r.status || '';
                if (st === 'FAILED') return 'error';
                if (st === 'NEEDS_MANUAL_VERIFICATION') return 'warn';
                if (st === 'COMPLETED' || st === 'COMPLETED_WITHOUT_KYC') return 'ok';
                return 'pending';
            }
            default:
                return 'pending';
        }
    }

    /** Human-readable label for a raw AppRegistration status enum value. */
    statusLabel(status?: string): string {
        if (!status) return '—';
        const tk = `smartEnrollProjects.recordDetail.statusLabel.${status}`;
        const translated = this._transloco.translate(tk);
        if (!translated || translated === tk) return this._humanizeFieldKey(status);
        return translated;
    }

    statusPillClass(status?: string): string {
        switch (status) {
            case 'COMPLETED':
                return 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
            case 'COMPLETED_WITHOUT_KYC':
                return 'bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200';
            case 'FAILED':
                return 'bg-red-100 text-red-900 dark:bg-red-950/50 dark:text-red-200';
            case 'NEEDS_MANUAL_VERIFICATION':
                return 'bg-orange-100 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
            default:
                return 'bg-stone-200 text-stone-800 dark:bg-gray-800 dark:text-stone-200';
        }
    }

    verdictTitleKey(status?: string): string {
        const base = 'smartEnrollProjects.recordDetail.verdict.';
        switch (status) {
            case 'COMPLETED':
                return `${base}completedTitle`;
            case 'COMPLETED_WITHOUT_KYC':
                return `${base}completedNoKycTitle`;
            case 'FAILED':
                return `${base}failedTitle`;
            case 'NEEDS_MANUAL_VERIFICATION':
                return `${base}manualTitle`;
            default:
                return `${base}inProgressTitle`;
        }
    }

    verdictSubtitleKey(status?: string): string {
        const base = 'smartEnrollProjects.recordDetail.verdict.';
        switch (status) {
            case 'COMPLETED':
                return `${base}completedSubtitle`;
            case 'COMPLETED_WITHOUT_KYC':
                return `${base}completedNoKycSubtitle`;
            case 'FAILED':
                return `${base}failedSubtitle`;
            case 'NEEDS_MANUAL_VERIFICATION':
                return `${base}manualSubtitle`;
            default:
                return `${base}inProgressSubtitle`;
        }
    }

    /**
     * Verdict card surface — a neutral white card with a thin hairline border for every status.
     * Color is reserved for the icon badge only (see `verdictIconBadgeClass`), avoiding a
     * full tinted-background panel.
     */
    verdictPanelClass(status?: string): string {
        switch (status) {
            case 'FAILED':
                return 'verdict-card--error';
            default:
                return 'verdict-card--neutral';
        }
    }

    /** Small colored circle behind the verdict icon — the only spot of status color on the card. */
    verdictIconBadgeClass(status?: string): string {
        switch (status) {
            case 'COMPLETED':
                return 'verdict-icon-badge--ok';
            case 'COMPLETED_WITHOUT_KYC':
                return 'verdict-icon-badge--warn';
            case 'FAILED':
                return 'verdict-icon-badge--error';
            case 'NEEDS_MANUAL_VERIFICATION':
                return 'verdict-icon-badge--manual';
            default:
                return 'verdict-icon-badge--pending';
        }
    }

    resumeContactRows(r: AppRegistrationDetail | null): { key: 'email' | 'phone'; value: string; validated: boolean }[] {
        if (!r) return [];
        const rows: { key: 'email' | 'phone'; value: string; validated: boolean }[] = [];
        const iv = r.informationValidation as Record<string, unknown> | null | undefined;

        const email =
            r.email ??
            (iv && typeof iv['email'] === 'string' ? (iv['email'] as string) : undefined) ??
            (r.emailValidation as { email?: string } | undefined)?.email;
        if (email) {
            rows.push({
                key: 'email',
                value: email,
                validated: (r.emailValidation as { status?: string } | undefined)?.status === 'validated',
            });
        }

        const pv = r.phoneValidation as { phone?: string; countryCode?: string; status?: string } | undefined;
        const rawPhone =
            r.phone ??
            (iv && typeof iv['phone'] === 'string' ? (iv['phone'] as string) : undefined) ??
            pv?.phone;
        if (rawPhone) {
            const cc = pv?.countryCode ?? (iv && typeof iv['countryCode'] === 'string' ? (iv['countryCode'] as string) : '');
            const prettyPhone = cc ? `${cc} ${rawPhone}` : rawPhone;
            rows.push({
                key: 'phone',
                value: prettyPhone,
                validated: pv?.status === 'validated',
            });
        }

        return rows;
    }

    resumePersonalRows(r: AppRegistrationDetail | null): { key: string; value: string }[] {
        return this.informationRows(r).filter((row) => !RESUME_PERSONAL_EXCLUDE.has(row.key));
    }

    /**
     * Up to three concise identity facts shown under the name (DOB, gender, nationality...).
     * Drawn from `informationValidation`, formatted using the same helpers as the rest of the resume.
     */
    resumeFacts(r: AppRegistrationDetail | null): string[] {
        const iv = r?.informationValidation as Record<string, unknown> | null | undefined;
        if (!iv) return [];
        const facts: string[] = [];
        for (const key of RESUME_FACT_KEYS) {
            if (facts.length >= 3) break;
            const raw = iv[key];
            if (raw == null || raw === '' || typeof raw === 'object') continue;
            const formatted = this._formatInformationValue(key, raw);
            if (!formatted) continue;
            if (key === 'dateOfBirth' || key === 'birthDate') {
                facts.push(`DOB ${formatted.split(' ')[0]}`);
            } else {
                facts.push(formatted);
            }
        }
        return facts;
    }

    /**
     * All OCR display keys (the same `cleanOcrExtraction` order the live UI uses), minus the
     * name-related fields that are already shown above as the extracted name.
     */
    resumeDocumentFields(): { key: string; value: string }[] {
        const ocr = this.ocrData();
        const keys = this.ocrDisplayKeys();
        if (!ocr || keys.length === 0) return [];
        const rows: { key: string; value: string }[] = [];
        for (const key of keys) {
            if (RESUME_DOCUMENT_OCR_EXCLUDE.has(key)) continue;
            const raw = ocr[key];
            if (raw == null || raw === '') continue;
            rows.push({ key, value: String(raw) });
        }
        return rows;
    }

    resumeDocumentFullName(): string {
        const ocr = this.ocrData();
        if (!ocr) return '';
        const first = typeof ocr['First Name'] === 'string' ? (ocr['First Name'] as string) : '';
        const last = typeof ocr['Last Name'] === 'string' ? (ocr['Last Name'] as string) : '';
        const combined = `${first} ${last}`.trim();
        if (combined) return combined;
        const full = typeof ocr['Full Name'] === 'string' ? (ocr['Full Name'] as string) : '';
        return full;
    }

    documentFrontSrc(r: AppRegistrationDetail | null): SafeUrl | string {
        const dv = r?.documentValidation as { url?: string } | null | undefined;
        return dv?.url ? this.trustHttpUrl(dv.url) : '';
    }

    documentBackSrc(r: AppRegistrationDetail | null): SafeUrl | string {
        const dv = r?.documentValidation as { backUrl?: string } | null | undefined;
        return dv?.backUrl ? this.trustHttpUrl(dv.backUrl) : '';
    }

    hasDocumentScans(r: AppRegistrationDetail | null): boolean {
        const dv = r?.documentValidation as { url?: string; backUrl?: string } | null | undefined;
        return !!(dv?.url || dv?.backUrl) || this.hasDocumentFace(r);
    }

    printedOn(): string {
        return DateTime.now().toFormat('MMM dd, yyyy HH:mm');
    }

    /**
     * CSS variables driven by `project.branding`. Falls back to neutral defaults if a token is missing
     * or the color string is invalid. Returned as a Record so Angular's `[style]` binding applies it.
     */
    brandingVars(): Record<string, string> {
        const project = this.project();
        const branding = project?.branding ?? {};
        const out: Record<string, string> = {};
        const safeColor = (value?: string): string | null => {
            if (!value || typeof value !== 'string') return null;
            const trimmed = value.trim();
            if (!trimmed || /[<>"']/.test(trimmed)) return null;
            return trimmed;
        };
        const primary = safeColor(branding.bgColor) || safeColor(branding.titleColor);
        if (primary) out['--resume-primary'] = primary;
        const ink = safeColor(branding.titleColor);
        if (ink) out['--resume-ink'] = ink;
        return out;
    }

    /**
     * CSS custom property for the resume score bar fill (`--v` is 0–100).
     * Prefer a Record `[style]` binding over `[style.--v]` for broader template compiler compatibility.
     */
    scoreBarVars(percent: number): Record<string, string> {
        const v = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;
        return { '--v': String(v) };
    }

    /**
     * Logo URL or data-uri suitable for an `<img src>`. Returns empty string when absent.
     */
    projectLogo(): string {
        const project = this.project();
        const logo = project?.branding?.logo;
        if (!logo || typeof logo !== 'string') return '';
        const trimmed = logo.trim();
        if (!trimmed) return '';
        if (trimmed.startsWith('http') || trimmed.startsWith('data:')) return trimmed;
        return `data:image/png;base64,${trimmed.replace(/^data:.*;base64,/, '')}`;
    }

    compareScore(): number {
        const r = this.record();
        const score = (r?.compareFaceVerification as { result?: { score?: number } } | undefined)?.result?.score;
        return scoreToPercent(normalizeUnitScore(score));
    }

    compareMinScorePercent(): number | null {
        return compareMinScoreDisplayPercent(this.record());
    }

    livenessDisplayPercent(): number {
        const r = this.record();
        const fromPerson = (r?.person as { livenessScore?: number } | undefined)?.livenessScore;
        const fromBio = (r?.biometricValidation as { livenessScore?: number } | undefined)?.livenessScore;
        const v = fromPerson ?? fromBio;
        return v != null ? scoreToPercent(normalizeUnitScore(v)) : 0;
    }

    livenessMinScorePercent(): number | null {
        return livenessMinScoreDisplayPercent(this.record());
    }

    private _initOcr(r: AppRegistrationDetail): void {
        this._syncEvidenceSide(r);
        const dv = r.documentValidation as { OCRExtraction?: Record<string, unknown> } | null | undefined;
        const raw = dv?.OCRExtraction;
        if (!raw || typeof raw !== 'object') {
            this.ocrData.set({});
            this.ocrDisplayKeys.set([]);
            return;
        }
        const copy = { ...raw };
        const keys = cleanOcrExtraction(copy);
        this.ocrData.set(copy);
        this.ocrDisplayKeys.set(keys);
    }

    selectTab(tab: RecordDetailTabId): void {
        this.activeTab.set(tab);
        this._showTabs();
    }

    /** A check or a score outside the tabs can open one that is further down the page. */
    private _showTabs(): void {
        const tabs = this._tablist?.nativeElement;
        if (!tabs) return;
        const top = tabs.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.6) {
            const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            tabs.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        }
    }

    shortRecordId(id?: string): string {
        return id ? `#${id.slice(-6).toUpperCase()}` : '—';
    }

    copyRecordId(id?: string): void {
        if (!id) return;
        this._clipboard.copy(id);
        this.copiedRecordId.set(true);
        if (this._copyIdTimer) clearTimeout(this._copyIdTimer);
        this._copyIdTimer = setTimeout(() => this.copiedRecordId.set(false), 1800);
    }

    recordStatusTone(status?: string): StatusTone {
        return resolveStatusTone(status);
    }

    isHumanIdIssued(r: AppRegistrationDetail | null = this.record()): boolean {
        return Boolean((r?.zelfKey as { issued?: boolean } | null | undefined)?.issued);
    }

    hasHumanIdFlow(r: AppRegistrationDetail | null = this.record()): boolean {
        const pf = r?.projectFlow as { type?: string; humanAuthn?: { enabled?: boolean } } | null | undefined;
        return Boolean(pf?.humanAuthn?.enabled || pf?.type === 'humanAuthn');
    }

    humanIdProofDetails(r: AppRegistrationDetail | null = this.record()): {
        issued: boolean;
        recordId?: string;
        storage?: string;
        outputFormat?: string;
        createdAt?: string;
    } | null {
        const zk = r?.zelfKey as Record<string, unknown> | null | undefined;
        if (!zk || (!zk['issued'] && !this.hasHumanIdFlow(r))) return null;
        return {
            issued: Boolean(zk['issued']),
            recordId: typeof zk['recordId'] === 'string' ? zk['recordId'] : undefined,
            storage: typeof zk['storage'] === 'string' ? zk['storage'] : undefined,
            outputFormat: typeof zk['outputFormat'] === 'string' ? zk['outputFormat'] : undefined,
            createdAt: typeof zk['createdAt'] === 'string' ? zk['createdAt'] : undefined,
        };
    }

    documentLivenessStatus(r: AppRegistrationDetail | null = this.record()): 'passed' | 'failed' | null {
        const dv = r?.documentValidation as { documentLiveness?: { isLive?: boolean } } | null | undefined;
        if (typeof dv?.documentLiveness?.isLive !== 'boolean') return null;
        return dv.documentLiveness.isLive ? 'passed' : 'failed';
    }

    hasEvidenceFront(r: AppRegistrationDetail | null): boolean {
        return Boolean((r?.documentValidation as { url?: string } | null | undefined)?.url);
    }

    hasEvidenceBack(r: AppRegistrationDetail | null): boolean {
        return Boolean((r?.documentValidation as { backUrl?: string } | null | undefined)?.backUrl);
    }

    hasEvidencePortrait(r: AppRegistrationDetail | null): boolean {
        return this.hasDocumentFace(r);
    }

    evidenceDocumentSrc(r: AppRegistrationDetail | null): SafeUrl | string {
        if (!r) return '';
        const side = this.evidenceDocSide();
        if (side === 'front' && this.hasEvidenceFront(r)) return this.documentFrontSrc(r);
        if (side === 'back' && this.hasEvidenceBack(r)) return this.documentBackSrc(r);
        if (side === 'portrait' && this.hasEvidencePortrait(r)) return this.documentFaceSrc(r);
        if (this.hasEvidenceFront(r)) return this.documentFrontSrc(r);
        if (this.hasEvidencePortrait(r)) return this.documentFaceSrc(r);
        if (this.hasEvidenceBack(r)) return this.documentBackSrc(r);
        return '';
    }

    evidenceDocumentCaptionKey(): string {
        const side = this.evidenceDocSide();
        if (side === 'back') return 'smartEnrollProjects.recordDetail.backScan';
        if (side === 'portrait') return 'smartEnrollProjects.recordDetail.documentFace';
        return 'smartEnrollProjects.recordDetail.frontScan';
    }

    verdictChecklist(): RecordChecklistItem[] {
        const r = this.record();
        const livenessPct = this.livenessDisplayPercent();
        const compareStatus = this.compareStatus();
        return buildRecordChecklist(r, {
            consentState: this.stepState('consent'),
            emailState: this.stepState('email'),
            phoneState: this.stepState('phone'),
            documentState: this.stepState('documents'),
            biometricsState: this.stepState('biometrics'),
            compareState: this.stepState('compare'),
            nameState: this._nameState(),
            backgroundState: backgroundStepState(this.backgroundCheck(), r?.status),
            background: this.backgroundCheck(),
            livenessPercent: livenessPct > 0 ? livenessPct : null,
            comparePercent: compareStatus === 'passed' || compareStatus === 'failed' ? this.compareScore() : null,
            humanIdIssued: this.isHumanIdIssued(r),
            hasHumanIdFlow: this.hasHumanIdFlow(r),
        });
    }

    verdict(): RecordVerdict {
        return resolveRecordVerdict(this.record(), this.verdictChecklist(), this.stepState('compare'));
    }

    tabDotTone(tab: RecordDetailTabId): 'error' | 'review' | 'ok' | null {
        return resolveTabDotTone(tab, {
            documentState: this.stepState('documents'),
            biometricsState: this.stepState('biometrics'),
            compareState: this.stepState('compare'),
            nameState: this._nameState() ?? 'pending',
            backgroundState: backgroundStepState(this.backgroundCheck(), this.record()?.status),
            status: this.record()?.status,
        });
    }

    /** `null` when this record has no names card. A check that never ran needs a look only during review. */
    private _nameState(): StepState | null {
        if (!this.showNameMatchCard()) return null;
        const state = resolveNameState(this.record());
        return state === 'pending' && this.record()?.status === 'NEEDS_MANUAL_VERIFICATION' ? 'warn' : state;
    }

    openLightbox(src: SafeUrl | string, titleKey: string): void {
        if (!src) return;
        const translated = this._transloco.translate(titleKey);
        this.lightboxImage.set({ src, title: translated || titleKey });
        setTimeout(() => {
            const dialog = this._lightboxDialogRef?.nativeElement;
            if (dialog && !dialog.open) {
                dialog.returnValue = '';
                dialog.showModal();
            }
        });
    }

    closeLightbox(): void {
        const dialog = this._lightboxDialogRef?.nativeElement;
        if (dialog?.open) dialog.close('close');
        this.lightboxImage.set(null);
    }

    onLightboxClose(): void {
        const dialog = this._lightboxDialogRef?.nativeElement;
        if (dialog) dialog.returnValue = '';
        this.lightboxImage.set(null);
    }

    onLightboxPointerDown(event: PointerEvent): void {
        if ('closedBy' in HTMLDialogElement.prototype) return;
        this._lightboxPressedOutside = this._isPointerOutsideLightbox(event);
    }

    onLightboxPointerUp(event: PointerEvent): void {
        if ('closedBy' in HTMLDialogElement.prototype) return;
        if (this._lightboxPressedOutside && this._isPointerOutsideLightbox(event)) {
            this.closeLightbox();
        }
        this._lightboxPressedOutside = false;
    }

    private _isPointerOutsideLightbox(event: PointerEvent): boolean {
        const dialog = this._lightboxDialogRef?.nativeElement;
        if (!dialog) return false;
        const r = dialog.getBoundingClientRect();
        return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    }

    private _syncEvidenceSide(r: AppRegistrationDetail): void {
        if (this.hasEvidenceFront(r)) {
            this.evidenceDocSide.set('front');
        } else if (this.hasEvidencePortrait(r)) {
            this.evidenceDocSide.set('portrait');
        } else if (this.hasEvidenceBack(r)) {
            this.evidenceDocSide.set('back');
        }
    }

    private _setupScrollSpy(): void {
        this._observer?.disconnect();

        this._observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                const id = visible[0]?.target?.id;
                if (!id?.startsWith('step-')) return;
                const step = id.replace('step-', '') as StepId;
                if (STEP_ORDER.includes(step)) {
                    this.activeStep.set(step);
                    this._cdr.markForCheck();
                }
            },
            { root: null, rootMargin: '-12% 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5, 1] }
        );

        STEP_ORDER.filter((step) => step !== 'consent' || this.showConsentStep()).forEach((step) => {
            const el = document.getElementById(`step-${step}`);
            if (el) this._observer?.observe(el);
        });
    }
}
