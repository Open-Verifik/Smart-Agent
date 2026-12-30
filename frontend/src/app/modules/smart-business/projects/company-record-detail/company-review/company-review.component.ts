import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import type { BusinessMemberKYCRecord, BusinessRegistrationDossier, CorporateDocumentRecord, ReviewLogEntry } from '../../../smart-business.types';
import { KYB_COUNTRY_CHECKS, KYB_INTERNATIONAL_CHECKS } from '../../setup/steps/corporate-docs/kyb-check-catalog.util';
import {
    CompareRow,
    FileState,
    Finding,
    HistoryKind,
    PassedPart,
    PersonRow,
    SourceRow,
    Verdict,
    checksPassed,
    compareRows,
    findingsOf,
    historyKind,
    paperName,
    papersInOrder,
    passedParts,
    peopleRows,
    readable,
    sourceRows,
    stateOf,
} from './company-review.util';

const SEAL_SHAPE =
    'M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z';

const SECTION_ICONS: Record<Finding['section'], string> = {
    compare: 'M4 7h11M4 12h7M4 17h11M18 9l3 3-3 3',
    owners: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20.5c.6-4 3.4-6 7.5-6s6.9 2 7.5 6',
    papers: 'M6 3.5h8l4.5 4.5v12.5H6ZM14 3.5V8h4.5M9 12.5h6M9 16h6',
    sources: 'M12 3l7.5 3v5.5c0 4.6-3 8-7.5 9.5-4.5-1.5-7.5-4.9-7.5-9.5V6Z',
};

/** What a reviewer can ask for. `other` needs a name in the reviewer's words. */
const PAPERS = ['business_document', 'tax_document', 'proof_of_address', 'bylaws', 'bank_document', 'other'] as const;

const LIST_TITLES = new Map([...Object.values(KYB_COUNTRY_CHECKS).flat(), ...KYB_INTERNATIONAL_CHECKS].map(({ titleKey, value }) => [value, titleKey]));

export type PaperCategory = (typeof PAPERS)[number];

export interface PaperRequest {
    category: string;
    documentType: string;
    reason: string;
}

type Mode = 'choose' | 'approve' | 'ask' | 'decline';

/** A finished company for the person who decides: a summary first, then the evidence. */
@Component({
    selector: 'company-review',
    standalone: true,
    imports: [HasStaffPermissionDirective, NgTemplateOutlet, TranslocoModule],
    templateUrl: './company-review.component.html',
    styleUrl: './company-review.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyReviewComponent implements OnChanges {
    @Input({ required: true }) dossier!: BusinessRegistrationDossier;
    @Input() isAsking = false;
    @Input() isSaving = false;

    /** The reviewer's reason. Empty only when the checks passed. */
    @Output() approve = new EventEmitter<string>();
    @Output() askAgain = new EventEmitter<void>();
    @Output() askForPapers = new EventEmitter<PaperRequest[]>();
    @Output() copyLink = new EventEmitter<BusinessMemberKYCRecord>();
    @Output() decline = new EventEmitter<string>();
    @Output() leave = new EventEmitter<void>();
    @Output() openPaper = new EventEmitter<CorporateDocumentRecord>();
    @Output() openPerson = new EventEmitter<BusinessMemberKYCRecord>();
    @Output() resendLink = new EventEmitter<BusinessMemberKYCRecord>();

    private _host: ElementRef<HTMLElement> = inject(ElementRef);
    private _transloco = inject(TranslocoService);

    readonly paperName = paperName;
    readonly papers = PAPERS;
    readonly readable = readable;
    readonly sealShape = SEAL_SHAPE;
    readonly sectionIcons = SECTION_ICONS;

    chosen: PaperCategory[] = [];
    compared: CompareRow[] = [];
    sentPapers: CorporateDocumentRecord[] = [];
    error = '';
    findings: Finding[] = [];
    history: (ReviewLogEntry & { kind: HistoryKind })[] = [];
    mode: Mode = 'choose';
    needsReason = true;
    otherPaper = '';
    passed: PassedPart[] = [];
    people: PersonRow[] = [];
    reason = '';
    sources: SourceRow[] = [];
    state: FileState = 'waiting';

    ngOnChanges({ dossier }: SimpleChanges): void {
        if (!dossier) return;

        this.compared = compareRows(this.dossier);
        this.sentPapers = papersInOrder(this.dossier);
        // Nothing can be asked for a sample company: the server refuses it.
        this.findings = findingsOf(this.dossier).map((finding) => (this.dossier.isDemo ? { ...finding, canAskAgain: false } : finding));
        this.history = (this.dossier.review?.log || [])
            .map((entry) => ({ ...entry, kind: historyKind(entry.action) }))
            .sort((one, other) => String(other.at).localeCompare(String(one.at)));
        this.needsReason = !checksPassed(this.dossier);
        this.passed = passedParts(this.dossier);
        this.people = peopleRows(this.dossier);
        this.sources = sourceRows(this.dossier);
        this.state = stateOf(this.dossier);
        // A saved decision, or a request that went out, closes its form. A failed one keeps what was written.
        if (this.mode === 'choose') this._startOver();
        else this.start('choose');
    }

    get canAsk(): boolean {
        return !this.dossier.isDemo && Boolean(this.dossier.review?.isSent) && !this.isDecided;
    }

    get isDecided(): boolean {
        return this.state === 'approved' || this.state === 'declined';
    }

    get lastDecision(): ReviewLogEntry | undefined {
        return this.isDecided ? this.history.find(({ kind }) => kind === 'approved' || kind === 'declined') : undefined;
    }

    get openRequests() {
        return this.dossier.review?.requestedPapers.filter(({ isOpen }) => isOpen) || [];
    }

    /** What tells this company apart from another one with a similar name. */
    get facts(): { key: string; value: string }[] {
        const { checkDigit, city, country, entityType, taxId } = this.dossier.company;

        return [
            { key: 'compare.taxNumber', value: [taxId, checkDigit].filter(Boolean).join('-') },
            { key: 'facts.type', value: entityType || '' },
            { key: 'facts.place', value: [city, this._country(country)].filter(Boolean).join(', ') },
        ].filter(({ value }) => value);
    }

    get details(): { key: string; value: string }[] {
        const { commercialName, email, phone, website } = this.dossier.company;

        return [
            { key: 'tradeName', value: commercialName || '' },
            { key: 'email', value: email || '' },
            { key: 'phone', value: phone || '' },
            { key: 'website', value: website || '' },
            { key: 'fileId', value: this.dossier._id },
        ].filter(({ value }) => value);
    }

    /** The count belongs to the list it counts. Any other summary belongs to the company. */
    get isCount(): boolean {
        return this.summaryKey === 'one' || this.summaryKey === 'many';
    }

    get summaryKey(): string {
        if (this.isDecided) return this.state;
        if (this.state === 'filling' || this.state === 'asked') return this.state;

        return this.findings.length ? (this.findings.length === 1 ? 'one' : 'many') : 'clean';
    }

    date(value: string | null | undefined): string {
        const at = value ? new Date(value) : null;

        if (!at || Number.isNaN(at.getTime())) return '';

        return new Intl.DateTimeFormat(this._lang, { dateStyle: 'long', timeStyle: 'short' }).format(at);
    }

    /** Every source gives the day its own way; the table shows them all alike. */
    shown({ fact }: CompareRow, value: string): string {
        if (fact !== 'founded' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

        const day = new Date(`${value}T00:00:00Z`);

        return Number.isNaN(day.getTime()) ? value : new Intl.DateTimeFormat(this._lang, { dateStyle: 'long', timeZone: 'UTC' }).format(day);
    }

    listTitleKey(code: string): string {
        return LIST_TITLES.get(code) || '';
    }

    hasLink(member: BusinessMemberKYCRecord): boolean {
        return !this.dossier.isDemo && !this.isDecided && ['PENDING', 'INVITED', 'IN_PROGRESS'].includes(member.kycStatus);
    }

    verdictClass(verdict: Verdict): string {
        return `pill pill--${verdict}`;
    }

    isWebLink(url: string): boolean {
        return /^https:\/\//i.test(url || '');
    }

    show(section: Finding['section']): void {
        const target = this._host.nativeElement.querySelector<HTMLElement>(`#review-${section}`);
        const isCalm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        target?.scrollIntoView({ behavior: isCalm ? 'auto' : 'smooth', block: 'start' });
        target?.focus({ preventScroll: true });
    }

    start(mode: Mode): void {
        this._startOver();
        this.mode = mode;
        setTimeout(() => this._host.nativeElement.querySelector<HTMLElement>('#review-decision-title')?.focus());
    }

    toggle(paper: PaperCategory): void {
        this.chosen = this.chosen.includes(paper) ? this.chosen.filter((one) => one !== paper) : [...this.chosen, paper];
        this.error = '';
    }

    write(field: 'otherPaper' | 'reason', event: Event): void {
        this[field] = (event.target as HTMLInputElement).value;
        this.error = '';
    }

    send(): void {
        const reason = this.reason.trim();

        if (this.isSaving) return;
        if (this.mode === 'approve') {
            if (this.needsReason && !reason) this.error = 'reason';
            else this.approve.emit(reason);
        } else if (this.mode === 'decline') {
            this.decline.emit(reason);
        } else if (this.mode === 'ask') {
            this._ask(reason);
        }
        if (this.error) setTimeout(() => this._host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    }

    private _ask(reason: string): void {
        const other = this.otherPaper.trim();

        if (!this.chosen.length) this.error = 'paper';
        else if (this.chosen.includes('other') && !other) this.error = 'other';
        else if (!reason) this.error = 'why';
        else {
            this.askForPapers.emit(
                PAPERS.filter((paper) => this.chosen.includes(paper)).map((category) => ({
                    category,
                    documentType: category === 'other' ? other : this._transloco.translate(`smartBusiness.review.paper.${category}`),
                    reason,
                }))
            );
        }
    }

    private _startOver(): void {
        this.chosen = [];
        this.error = '';
        this.mode = 'choose';
        this.otherPaper = '';
        this.reason = '';
    }

    private get _lang(): string {
        return this._transloco.getActiveLang() || 'en';
    }

    private _country(code: string): string {
        try {
            return /^[a-z]{2}$/i.test(code || '') ? new Intl.DisplayNames([this._lang], { type: 'region' }).of(code.toUpperCase()) || code : code;
        } catch {
            return code;
        }
    }
}
