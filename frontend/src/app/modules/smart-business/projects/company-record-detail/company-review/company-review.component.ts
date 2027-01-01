import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import type { BusinessMemberKYCRecord, BusinessRegistrationDossier, CorporateDocumentRecord, ReviewLogEntry } from '../../../smart-business.types';
import { Proof, ProofPhoto, proofOf } from './company-proof.util';
import {
    CompareRow,
    FileState,
    Finding,
    HistoryKind,
    PersonRow,
    SourceRow,
    Verdict,
    checksPassed,
    compareRows,
    findingsOf,
    hasLink,
    historyKind,
    listTitleKey,
    paperName,
    papersInOrder,
    peopleRows,
    readable,
    sealsOf,
    sourceRows,
    stateOf,
} from './company-review.util';
import { ReviewHeaderComponent } from './review-header.component';
import { ReviewProofComponent } from './review-proof.component';
import { ReviewSealsComponent, ShownSeal } from './review-seals.component';

const SECTION_ICONS: Record<Finding['section'], string> = {
    compare: 'M4 7h11M4 12h7M4 17h11M18 9l3 3-3 3',
    owners: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20.5c.6-4 3.4-6 7.5-6s6.9 2 7.5 6',
    papers: 'M6 3.5h8l4.5 4.5v12.5H6ZM14 3.5V8h4.5M9 12.5h6M9 16h6',
    sources: 'M12 3l7.5 3v5.5c0 4.6-3 8-7.5 9.5-4.5-1.5-7.5-4.9-7.5-9.5V6Z',
};

/** What a reviewer can ask for. `other` needs a name in the reviewer's words. */
const PAPERS = ['business_document', 'tax_document', 'proof_of_address', 'bylaws', 'bank_document', 'other'] as const;

export type PaperCategory = (typeof PAPERS)[number];

export interface PaperRequest {
    category: string;
    documentType: string;
    reason: string;
}

/** A photo, with the words that say what it is. */
export interface OpenedPhoto {
    of: string;
    title: string;
    url: string;
}

/** The proof says the same as these, and better. */
const TOLD_BY_PROOF = ['address', 'idAnother', 'paperAnother', 'saysShare'];

type Mode = 'choose' | 'approve' | 'ask' | 'decline';

/** A finished company for the person who decides: a summary first, then the evidence. */
@Component({
    selector: 'company-review',
    standalone: true,
    imports: [HasStaffPermissionDirective, NgTemplateOutlet, ReviewHeaderComponent, ReviewProofComponent, ReviewSealsComponent, TranslocoModule],
    templateUrl: './company-review.component.html',
    styleUrl: './company-review.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyReviewComponent implements OnChanges {
    @Input({ required: true }) dossier!: BusinessRegistrationDossier;
    @Input() projectId = '';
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
    @Output() openPhoto = new EventEmitter<OpenedPhoto>();
    @Output() resendLink = new EventEmitter<BusinessMemberKYCRecord>();

    private _host: ElementRef<HTMLElement> = inject(ElementRef);
    private _transloco = inject(TranslocoService);

    readonly listTitleKey = listTitleKey;
    readonly paperName = paperName;
    readonly papers = PAPERS;
    readonly readable = readable;
    readonly sectionIcons = SECTION_ICONS;

    chosen: PaperCategory[] = [];
    compared: CompareRow[] = [];
    sentPapers: CorporateDocumentRecord[] = [];
    error = '';
    findings: (Finding & { proof: Proof | null })[] = [];
    history: (ReviewLogEntry & { kind: HistoryKind })[] = [];
    mode: Mode = 'choose';
    needsReason = true;
    otherPaper = '';
    people: PersonRow[] = [];
    reason = '';
    seals: ShownSeal[] = [];
    sources: SourceRow[] = [];
    state: FileState = 'waiting';

    ngOnChanges({ dossier }: SimpleChanges): void {
        if (!dossier) return;

        this.compared = compareRows(this.dossier);
        this.sentPapers = papersInOrder(this.dossier);
        const findings = findingsOf(this.dossier);

        // Nothing can be asked for a sample company: the server refuses it.
        this.findings = findings.map((finding) => ({
            ...finding,
            ...(this.dossier.isDemo ? { canAskAgain: false } : {}),
            proof: proofOf(this.dossier, finding, (value) => this._day(value)),
        }));
        this.history = (this.dossier.review?.log || [])
            .map((entry) => ({ ...entry, kind: historyKind(entry.action) }))
            .sort((one, other) => String(other.at).localeCompare(String(one.at)));
        this.needsReason = !checksPassed(this.dossier);
        this.people = peopleRows(this.dossier);
        this.seals = sealsOf(this.dossier, findings).map(({ id, isOk }) => ({ isOk, labelKey: `smartBusiness.review.seal.${id}` }));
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
    get facts(): { labelKey: string; value: string }[] {
        const { checkDigit, city, country, entityType, taxId } = this.dossier.company;

        return [
            { labelKey: 'smartBusiness.review.compare.taxNumber', value: [taxId, checkDigit].filter(Boolean).join('-') },
            { labelKey: 'smartBusiness.review.facts.type', value: entityType || '' },
            { labelKey: 'smartBusiness.review.facts.place', value: [city, this._country(country)].filter(Boolean).join(', ') },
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
        return fact === 'founded' ? this._day(value) : value;
    }

    private _day(value: string): string {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

        const day = new Date(`${value}T00:00:00Z`);

        return Number.isNaN(day.getTime()) ? value : new Intl.DateTimeFormat(this._lang, { dateStyle: 'long', timeZone: 'UTC' }).format(day);
    }

    hasLink(member: BusinessMemberKYCRecord): boolean {
        return hasLink(this.dossier, member);
    }

    hasText({ id, proof }: { id: string; proof: Proof | null }): boolean {
        return !proof || !TOLD_BY_PROOF.includes(id);
    }

    paramsOf({ paperKind, params }: Finding): Finding['params'] {
        const isKnown = PAPERS.some((paper) => paper !== 'other' && paper === paperKind);

        return {
            ...params,
            ...(params['date'] ? { date: this._day(String(params['date'])) } : {}),
            ...(isKnown ? { paper: this._transloco.translate(`smartBusiness.review.paper.${paperKind}`) } : {}),
        };
    }

    actionKey({ canAskAgain, member, paper }: Finding): string {
        if (canAskAgain) return this.isAsking ? 'asking' : 'askAgain';
        if (member) return 'owners.open';

        return paper?.fileUrl ? 'papers.open' : 'lookAt';
    }

    act({ canAskAgain, member, paper, section }: Finding): void {
        if (canAskAgain) this.askAgain.emit();
        else if (member) this.openPerson.emit(member);
        else if (paper?.fileUrl) this.openPaper.emit(paper);
        else this.show(section);
    }

    nameOfPaper({ paper }: Finding): string {
        return paper ? paperName(paper) : '';
    }

    showPhoto(finding: Finding, { labelKey, url }: ProofPhoto): void {
        this.openPhoto.emit({
            of: String(finding.params['name'] || this.dossier.company.legalName),
            title: labelKey ? this._transloco.translate(labelKey) : this.nameOfPaper(finding),
            url,
        });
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
