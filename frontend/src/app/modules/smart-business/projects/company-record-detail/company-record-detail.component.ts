import { CommonModule, Location } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    ViewChild,
    inject,
    signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { SubscriptionLike } from 'rxjs';
import { isSafePdfDataUrl } from 'app/core/security/safe-url.util';
import { CompanyReviewComponent, PaperRequest } from './company-review/company-review.component';
import { checksPassed } from './company-review/company-review.util';
import { SmartBusinessService } from '../../smart-business.service';
import type {
    BusinessMemberKYCRecord,
    BusinessRegistrationDossier,
    CompanyReviewData,
    CorporateDocumentRecord,
} from '../../smart-business.types';

export interface PreviewModalItem {
    title: string;
    subtitle?: string;
    url: string;
    isPdf: boolean;
}

@Component({
    selector: 'company-record-detail',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
        ClipboardModule,
        TranslocoModule,
        CompanyReviewComponent,
    ],
    templateUrl: './company-record-detail.component.html',
    styleUrls: ['./company-record-detail.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartBusinessCompanyRecordDetailComponent implements OnInit, OnDestroy {
    @ViewChild('docPreviewDialog') private _docPreviewDialogRef?: ElementRef<HTMLDialogElement>;

    private _route: ActivatedRoute;
    private _router: Router;
    private _businessService: SmartBusinessService;
    private _cdr: ChangeDetectorRef;
    private _snack: MatSnackBar;
    private _clipboard: Clipboard;
    private _location: Location | null = null;
    private _transloco: TranslocoService | null = null;
    private _sanitizer: DomSanitizer | null = null;
    private _locationSub?: SubscriptionLike;

    constructor(
        route?: ActivatedRoute,
        router?: Router,
        businessService?: SmartBusinessService,
        cdr?: ChangeDetectorRef,
        snack?: MatSnackBar,
        clipboard?: Clipboard
    ) {
        this._route = route || (inject(ActivatedRoute, { optional: true }) as any);
        this._router = router || (inject(Router, { optional: true }) as any);
        this._businessService = businessService || (inject(SmartBusinessService, { optional: true }) as any);
        this._cdr = cdr || (inject(ChangeDetectorRef, { optional: true }) as any);
        this._snack = snack || (inject(MatSnackBar, { optional: true }) as any);
        this._clipboard = clipboard || (inject(Clipboard, { optional: true }) as any);
        try {
            this._location = inject(Location, { optional: true });
        } catch {
            this._location = null;
        }
        try {
            this._transloco = inject(TranslocoService, { optional: true });
        } catch {
            this._transloco = null;
        }
        try {
            this._sanitizer = inject(DomSanitizer, { optional: true });
        } catch {
            this._sanitizer = null;
        }
    }

    projectId = '';
    recordId = '';

    loading = signal(true);
    loadFailed = signal(false);
    saving = signal(false);
    asking = signal(false);
    dossier = signal<BusinessRegistrationDossier | null>(null);

    selectedMember = signal<BusinessMemberKYCRecord | null>(null);
    activeAppRegistrationId = signal<string>('');
    activeTransitionMemberId = signal<string>('');
    previewModalItem = signal<PreviewModalItem | null>(null);

    private _safeUrlCache = new Map<string, SafeResourceUrl>();
    private _boundDialogs = new WeakSet<HTMLDialogElement>();

    ngOnInit(): void {
        this._route.params.subscribe((params) => {
            const nextProjectId = params['projectId'] || '';
            const nextRecordId = params['recordId'] || '';
            const nextAppRegId = params['appRegistrationId'] || this._extractAppRegIdFromUrl(this._location?.path() || '');

            const recordChanged = nextRecordId && nextRecordId !== this.recordId;
            this.projectId = nextProjectId;
            this.recordId = nextRecordId;
            this.activeAppRegistrationId.set(nextAppRegId || '');

            if (recordChanged) {
                this._loadDossier(this.recordId);
            } else if (this.dossier()) {
                this._syncSelectedMemberFromRoute(this.activeAppRegistrationId());
            }
        });

        if (this._location && typeof this._location.subscribe === 'function') {
            this._locationSub = this._location.subscribe((ev) => {
                const path = ev?.url || this._location?.path() || '';
                const nextAppRegId = this._extractAppRegIdFromUrl(path);
                const direction = nextAppRegId ? 'forward' : 'backward';
                this._runDirectionalViewTransition(
                    () => {
                        this.activeAppRegistrationId.set(nextAppRegId);
                        this._syncSelectedMemberFromRoute(nextAppRegId);
                    },
                    direction,
                    nextAppRegId ? 'rep-kyc-heading' : 'company-dossier-heading'
                );
            });
        }
    }

    ngOnDestroy(): void {
        this._locationSub?.unsubscribe?.();
    }

    private _extractAppRegIdFromUrl(url: string): string {
        if (!url) return '';
        const match = url.match(/\/app-registration\/([^/?#]+)/i);
        return match?.[1] ? decodeURIComponent(match[1]) : '';
    }

    private _syncSelectedMemberFromRoute(appRegId: string): void {
        const currentDossier = this.dossier();
        if (!currentDossier || !appRegId) {
            this.selectedMember.set(null);
            this._cdr?.markForCheck();
            return;
        }
        const match = (currentDossier.representatives || []).find(
            (m) => m.kycAppRegistrationId === appRegId || m._id === appRegId
        );
        if (match) {
            this.selectedMember.set(match);
            this.activeTransitionMemberId.set(match._id);
        } else {
            this.selectedMember.set(null);
        }
        this._cdr?.markForCheck();
    }

    private _t(key: string, params?: Record<string, any>, fallback = ''): string {
        return this._transloco?.translate(key, params) || fallback;
    }

    reload(): void {
        this._loadDossier(this.recordId);
    }

    private _loadDossier(id: string): void {
        this.loading.set(true);
        this.loadFailed.set(false);
        this.dossier.set(null);
        this._businessService.getCompanyRecord(id).subscribe({
            next: (data) => {
                this.dossier.set(data);
                const targetAppReg =
                    this.activeAppRegistrationId() || this._extractAppRegIdFromUrl(this._location?.path() || '');
                if (targetAppReg) {
                    this.activeAppRegistrationId.set(targetAppReg);
                    this._syncSelectedMemberFromRoute(targetAppReg);
                }
                this.loading.set(false);
                this._cdr.markForCheck();
            },
            error: () => {
                this.loading.set(false);
                this.loadFailed.set(true);
                this._cdr.markForCheck();
            },
        });
    }

    isPdfDocument(doc: CorporateDocumentRecord | null | undefined): boolean {
        if (!doc) return false;
        const mime = (doc.mimeType || '').toLowerCase();
        const name = (doc.filename || '').toLowerCase();
        const url = (doc.fileUrl || '').toLowerCase().split('?')[0];
        return mime.includes('pdf') || name.endsWith('.pdf') || url.endsWith('.pdf');
    }

    isImageDocument(doc: CorporateDocumentRecord | null | undefined): boolean {
        if (!doc) return false;
        const mime = (doc.mimeType || '').toLowerCase();
        const name = (doc.filename || '').toLowerCase();
        const url = (doc.fileUrl || '').toLowerCase().split('?')[0];
        return (
            mime.startsWith('image/') ||
            /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(name) ||
            /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(url)
        );
    }

    safeResourceUrl(rawUrl: string | null | undefined): SafeResourceUrl | null {
        const url = String(rawUrl || '').trim();
        if (!url || !isSafePdfDataUrl(url)) return null;
        if (!this._sanitizer) return url as unknown as SafeResourceUrl;
        let cached = this._safeUrlCache.get(url);
        if (!cached) {
            cached = this._sanitizer.bypassSecurityTrustResourceUrl(url);
            this._safeUrlCache.set(url, cached);
        }
        return cached;
    }

    formatDocCategory(category: string | null | undefined): string {
        const c = String(category || '').toLowerCase();
        if (c === 'business_document' || c === 'certificate_of_incorporation') {
            return 'Business Registration / Chamber';
        }
        if (c === 'tax_document' || c === 'rut') {
            return 'Tax ID Certificate (RUT / TIN)';
        }
        if (c === 'bank_document') {
            return 'Bank Certificate';
        }
        if (c === 'articles_of_incorporation' || c === 'bylaws') {
            return 'Articles of Incorporation';
        }
        return category || 'Corporate Document';
    }

    formatMemberRole(role: string | null | undefined): string {
        const r = String(role || '').toLowerCase();
        if (r === 'legal_representative') return 'Legal Representative';
        if (r === 'beneficial_owner') return 'Beneficial Owner (UBO)';
        if (r === 'director') return 'Board Director';
        if (r === 'executive') return 'Executive Officer';
        if (r === 'signatory') return 'Authorized Signatory';
        return role || 'Legal Representative';
    }

    formatKycStep(step: string | null | undefined): string {
        const s = String(step || '').toLowerCase();
        if (s === 'completed' || s === 'end') return 'Completed';
        if (s === 'liveness' || s === 'biometrics') return 'Liveness Selfie';
        if (s === 'document' || s === 'documents') return 'Identity Document';
        if (s === 'instructions' || s === '1') return 'Invited / Ready';
        return step || 'In Progress';
    }

    memberOcrEntries(member: BusinessMemberKYCRecord | null | undefined): Array<{ label: string; value: string }> {
        const ocr = member?.documentValidation?.OCRExtraction;
        if (!ocr || typeof ocr !== 'object') return [];

        const rows: Array<{ label: string; value: string }> = [];
        const add = (label: string, rawVal: unknown) => {
            if (rawVal === null || rawVal === undefined || rawVal === '') return;
            if (typeof rawVal === 'object') return;
            const cleaned = String(rawVal).split('|')[0].trim();
            if (cleaned) rows.push({ label, value: cleaned });
        };

        add('First Name', ocr.firstName || ocr['First Name']);
        add('Last Name', ocr.lastName || ocr['Last Name']);
        add('Full Name', ocr.fullName || ocr['Full Name']);
        add('Document Type', ocr.documentType || member?.documentValidation?.documentType);
        add('Document Number', ocr.documentNumber || member?.documentValidation?.documentNumber);
        add('Date of Birth', ocr.dateOfBirth || ocr['Date of Birth']);
        add('Place of Birth', ocr.placeOfBirth || ocr['Place of Birth']);
        add('Date of Expedition', ocr.dateOfExpedition || ocr['Date of Issue']);
        add('Expiration Date', ocr.expirationDate || ocr['Expiration Date']);
        add('Sex / Gender', ocr.sex || ocr.gender);
        add('Blood Type', ocr.bloodType);
        add('Height', ocr.height);
        add('Nationality', ocr.nationality);

        return rows;
    }

    openDocumentPreview(doc: CorporateDocumentRecord, event?: Event): void {
        event?.stopPropagation();
        if (!doc?.fileUrl) return;
        this.previewModalItem.set({
            title: doc.filename,
            subtitle: this.formatDocCategory(doc.category),
            url: doc.fileUrl,
            isPdf: this.isPdfDocument(doc),
        });
        this._cdr?.markForCheck();
        setTimeout(() => {
            const dlg = this._docPreviewDialogRef?.nativeElement;
            if (dlg && typeof dlg.showModal === 'function' && !dlg.open) {
                this._attachLightDismissFallback(dlg);
                dlg.showModal();
            }
        }, 0);
    }

    openImagePreview(url: string | undefined | null, title: string, subtitle = ''): void {
        if (!url) return;
        this.previewModalItem.set({
            title,
            subtitle,
            url,
            isPdf: false,
        });
        this._cdr?.markForCheck();
        setTimeout(() => {
            const dlg = this._docPreviewDialogRef?.nativeElement;
            if (dlg && typeof dlg.showModal === 'function' && !dlg.open) {
                this._attachLightDismissFallback(dlg);
                dlg.showModal();
            }
        }, 0);
    }

    closeDocumentPreview(): void {
        const dlg = this._docPreviewDialogRef?.nativeElement;
        if (dlg?.open) {
            dlg.close();
        }
        this.previewModalItem.set(null);
        this._cdr?.markForCheck();
    }

    /**
     * Opens the in-screen Representative KYC view
     * and updates the browser URL to:
     * /smart-business/projects/:projectId/records/:recordId/app-registration/:appRegistrationId
     */
    selectMember(member: BusinessMemberKYCRecord, event?: Event): void {
        event?.stopPropagation();
        const targetAppRegId = member.kycAppRegistrationId || member._id;

        this.activeTransitionMemberId.set(member._id);
        this._cdr?.detectChanges?.();

        const targetUrl = `/smart-business/projects/${this.projectId}/records/${this.recordId}/app-registration/${targetAppRegId}`;
        if (this._location && typeof this._location.go === 'function') {
            this._location.go(targetUrl);
        }

        this._runDirectionalViewTransition(
            () => {
                this.activeAppRegistrationId.set(targetAppRegId);
                this.selectedMember.set(member);
            },
            'forward',
            'rep-kyc-heading'
        );
    }

    /**
     * Returns from the Representative KYC view back to the Company Dossier view:
     * /smart-business/projects/:projectId/records/:recordId
     */
    closeMemberDrawer(event?: Event): void {
        event?.stopPropagation();
        const targetUrl = `/smart-business/projects/${this.projectId}/records/${this.recordId}`;
        if (this._location && typeof this._location.go === 'function') {
            this._location.go(targetUrl);
        }

        this._runDirectionalViewTransition(
            () => {
                this.selectedMember.set(null);
                this.activeAppRegistrationId.set('');
            },
            'backward',
            'company-dossier-heading',
            () => {
                this.activeTransitionMemberId.set('');
                this._cdr?.markForCheck();
            }
        );
    }

    openFullKycRecord(member: BusinessMemberKYCRecord, event?: Event): void {
        event?.stopPropagation();
        if (!member?.kycAppRegistrationId || !this.projectId) return;
        void this._router.navigate(['/smart-enroll/projects', this.projectId, 'records', member.kycAppRegistrationId]);
    }

    private _runDirectionalViewTransition(
        updateFn: () => void,
        direction: 'forward' | 'backward',
        focusHeadingId: string,
        cleanupFn?: () => void
    ): void {
        const doc = typeof document !== 'undefined' ? (document as any) : null;
        const applyUpdate = () => {
            updateFn();
            this._cdr?.detectChanges?.();
            this._cdr?.markForCheck?.();
        };

        const focusHeading = () => {
            if (typeof document !== 'undefined') {
                document.getElementById(focusHeadingId)?.focus({ preventScroll: true });
            }
            cleanupFn?.();
        };

        if (!doc || typeof doc.startViewTransition !== 'function') {
            applyUpdate();
            focusHeading();
            return;
        }

        try {
            let transition: any;
            try {
                transition = doc.startViewTransition({
                    update: applyUpdate,
                    types: [direction],
                });
            } catch {
                transition = doc.startViewTransition(applyUpdate);
            }
            if (transition?.finished && typeof transition.finished.finally === 'function') {
                transition.finished.finally(() => focusHeading());
            } else {
                focusHeading();
            }
        } catch {
            applyUpdate();
            focusHeading();
        }
    }

    private _attachLightDismissFallback(dialog: HTMLDialogElement): void {
        if (this._boundDialogs.has(dialog)) return;
        this._boundDialogs.add(dialog);

        if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
            const outside = (e: PointerEvent, dlg: HTMLDialogElement) => {
                const r = dlg.getBoundingClientRect();
                return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            };
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e: PointerEvent) => {
                pressedOutside = outside(e, dialog);
            });
            dialog.addEventListener('pointerup', (e: PointerEvent) => {
                if (pressedOutside && outside(e, dialog)) {
                    dialog.close();
                }
            });
        }
    }

    resendInvite(member: BusinessMemberKYCRecord): void {
        const d = this.dossier();
        if (!d) return;

        this._businessService.resendRepresentativeInvite(d._id, member._id).subscribe({
            next: () => {
                this._snack.open(
                    this._t(
                        'smartBusiness.dossier.inviteResent',
                        { name: `${member.firstName} ${member.lastName}` },
                        `Verification link resent to ${member.firstName} ${member.lastName}`
                    ),
                    'OK',
                    { duration: 3500 }
                );
            },
            error: () => {
                this._notify('inviteFailed', "We couldn't send the link. Try again in a moment.");
            },
        });
    }

    copyInviteUrl(member: BusinessMemberKYCRecord): void {
        if (!member.inviteUrl) {
            this._notify('inviteLinkUnavailable', 'There is no link to copy yet. Resend the invitation first.');
            return;
        }
        this._clipboard.copy(member.inviteUrl);
        this._snack.open(
            this._t('smartBusiness.dossier.inviteLinkCopied', undefined, 'Direct KYC verification link copied to clipboard'),
            'OK',
            { duration: 2500 }
        );
    }

    /** A company whose checks did not run or did not pass can only be approved by hand, with a written reason. */
    approve(reason: string): void {
        const d = this.dossier();
        if (!d || (!reason && !checksPassed(d))) return;
        this._saveStatus('COMPLETED', reason || 'Approved after its checks passed.', 'approvedSuccess', 'KYB dossier approved successfully');
    }

    decline(reason: string): void {
        this._saveStatus('REJECTED', reason || 'Not approved by the reviewer.', 'rejectedSuccess', 'Dossier marked as Rejected');
    }

    askForPapers(papers: PaperRequest[]): void {
        const d = this.dossier();
        if (!d || this.saving()) return;

        this.saving.set(true);
        this._businessService.requestPapers(d._id, papers).subscribe({
            next: ({ emailSent, requestedPapers }) => {
                this.saving.set(false);
                this._addToReview('REQUEST_DOCUMENTS', '', { requestedPapers });
                if (emailSent) this._notify('papersAsked', 'We asked the company by email.');
                else this._notify('papersAskedNoEmail', "The papers are on the company's file, but the email didn't go out. Tell the company yourself.");
            },
            error: () => {
                this.saving.set(false);
                this._notify('papersNotAsked', "We couldn't ask for the papers, so the company got nothing. Try again.");
            },
        });
    }

    /** Shows what was just done without loading the file again. */
    private _addToReview(action: string, note: string, more: Partial<CompanyReviewData> = {}): void {
        this.dossier.update((cur) =>
            cur?.review
                ? {
                      ...cur,
                      review: {
                          ...cur.review,
                          ...more,
                          log: [...cur.review.log, { action, at: new Date().toISOString(), newStatus: cur.status, note }],
                      },
                  }
                : cur
        );
    }

    askChecksAgain(): void {
        const d = this.dossier();
        if (!d || this.asking()) return;

        this.asking.set(true);
        this._businessService.askChecksAgain(d._id).subscribe({
            next: (updated) => {
                this.asking.set(false);
                this.dossier.update((cur) =>
                    cur
                        ? {
                              ...cur,
                              officialRegistryChecks: updated.officialRegistryChecks,
                              review: updated.review,
                              riskAssessment: updated.riskAssessment,
                              status: updated.status,
                              unansweredChecks: updated.unansweredChecks,
                          }
                        : cur
                );
                if (updated.unansweredChecks) this._notify('stillNoAnswer', "Some checks still didn't answer. Try again later.");
                else this._notify('allAnswered', 'Every check has an answer now.');
            },
            error: () => {
                this.asking.set(false);
                this._notify('askAgainFailed', "We couldn't ask again. Try again in a moment.");
            },
        });
    }

    private _saveStatus(status: BusinessRegistrationDossier['status'], notes: string, successKey: string, fallback: string): void {
        const d = this.dossier();
        if (!d || this.saving()) return;

        this.saving.set(true);
        this._businessService.updateCompanyRecordStatus(d._id, status, notes).subscribe({
            next: () => {
                this.saving.set(false);
                this.dossier.update((cur) => (cur ? { ...cur, status } : cur));
                this._addToReview(status === 'COMPLETED' ? 'MANUAL_REVIEW_APPROVE' : 'MANUAL_REVIEW_REJECT', notes);
                this._notify(successKey, fallback);
            },
            error: () => {
                this.saving.set(false);
                this._notify('actionFailed', "We couldn't save your decision, so nothing changed. Try again.");
            },
        });
    }

    private _notify(key: string, fallback: string): void {
        this._snack.open(this._t(`smartBusiness.dossier.${key}`, undefined, fallback), 'OK', { duration: 5000 });
        this._cdr.markForCheck();
    }

    returnToRecords(): void {
        void this._router.navigate(['/smart-business/projects', this.projectId, 'records']);
    }
}
