import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
    Component,
    DestroyRef,
    OnInit,
    ViewChild,
    ViewEncapsulation,
    inject,
    signal,
    effect,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoModule } from '@jsverse/transloco';
import { DateTime } from 'luxon';
import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { SmartScanService } from '../smart-scan.service';
import type { DocumentValidation } from '../smart-scan.types';
import {
    normalizeLivenessPercent,
    resolveDocumentLivenessObject,
} from '../document-liveness/document-liveness-forensics.util';

import {
    isPurged,
    isNoStorage,
    isEphemeral,
    getRetentionBadge,
} from '../smart-scan-retention.util';

interface ScanFilters {
    documentType: string;
    documentNumber: string;
    country: string;
    status: string;
    documentCategory: string;
    nationality: string;
}

const EMPTY_FILTERS: ScanFilters = {
    documentType: '',
    documentNumber: '',
    country: '',
    status: '',
    documentCategory: '',
    nationality: '',
};

@Component({
    selector: 'scan-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatPaginatorModule,
        MatTableModule,
        MatButtonToggleModule,
        MatProgressSpinnerModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatTooltipModule,
        TranslocoModule,
    ],
    templateUrl: './scan-list.component.html',
    encapsulation: ViewEncapsulation.None,
})
export class ScanListComponent implements OnInit {
    @ViewChild(MatPaginator) paginator: MatPaginator;

    displayedColumns = ['image', 'documentType', 'documentNumber', 'name', 'status', 'method', 'country', 'date'];
    dataSource = new MatTableDataSource<DocumentValidation>([]);

    private _scanService = inject(SmartScanService);
    private _router = inject(Router);
    private _route = inject(ActivatedRoute);
    private _authGate = inject(AuthRequiredGateService);
    private _destroyRef = inject(DestroyRef);

    viewMode = signal<'cards' | 'table'>('cards');
    scans = this._scanService.scans;
    total = this._scanService.total;
    loading = this._scanService.loading;
    pageSize = this._scanService.pageSize;
    pageIndex = this._scanService.pageIndex;
    readonly pageSizeOptions = [6, 12, 24, 48];
    failedImageIds = signal<Set<string>>(new Set());

    quickSearch = '';
    showFilters = false;
    activeFilters: ScanFilters = { ...EMPTY_FILTERS };

    readonly STATUS_OPTIONS = [
        'ASSESSING', 'ACTIVE', 'FAILED',
        'NEEDS_MANUAL_VERIFICATION', 'NOT_FOUND',
        'EXPIRED', 'ACTIVE_BUT_UNVERIFIED',
    ];

    readonly isPurged = isPurged;
    readonly isNoStorage = isNoStorage;
    readonly isEphemeral = isEphemeral;
    readonly getRetentionBadge = getRetentionBadge;

    constructor() {
        effect(() => {
            this.dataSource.data = this.filteredScans;
        });
    }

    ngOnInit(): void {
        this._authGate.runWithAuthOrDialog({
            onAuthenticated: () => this._initScanListFromRoute(),
            panelClass: 'auth-required-dialog',
        });
    }

    private _initScanListFromRoute(): void {
        let hasLoaded = false;

        this._route.queryParams.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((params) => {
            const view = params['view'];
            const targetView = view === 'table' ? 'table' : 'cards';
            if (this.viewMode() !== targetView) {
                this.viewMode.set(targetView);
            }
            if (!hasLoaded) {
                hasLoaded = true;
                this.loadData();
            }
        });
    }

    get filteredScans(): DocumentValidation[] {
        const q = this.quickSearch.toLowerCase().trim();
        if (!q) return this.scans();
        return this.scans().filter((s) => {
            const ocr = s.OCRExtraction as Record<string, unknown> | undefined;
            return (
                s.documentType?.toLowerCase().includes(q) ||
                s.documentNumber?.toLowerCase().includes(q) ||
                String(ocr?.['firstName'] ?? '').toLowerCase().includes(q) ||
                String(ocr?.['lastName'] ?? '').toLowerCase().includes(q) ||
                String(ocr?.['fullName'] ?? '').toLowerCase().includes(q)
            );
        });
    }

    get activeFilterCount(): number {
        return Object.values(this.activeFilters).filter((v) => v.length > 0).length;
    }

    setViewMode(mode: 'cards' | 'table') {
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { view: mode },
            queryParamsHandling: 'merge',
        });
    }

    get isBusinessMode(): boolean {
        return this._router.url.startsWith('/smart-business');
    }

    get scanTarget(): 'business' | 'personal' {
        return this.isBusinessMode ? 'business' : 'personal';
    }

    get basePath(): string {
        return this.isBusinessMode ? '/smart-business/smart-scan' : '/smart-enroll/smart-scan';
    }

    loadData() {
        this.failedImageIds.set(new Set());
        this._scanService.pageIndex.set(this.pageIndex());
        this._scanService.pageSize.set(this.pageSize());

        const filters: Record<string, string> = {};
        for (const [key, val] of Object.entries(this.activeFilters)) {
            if (val) filters[key] = val;
        }

        this._scanService
            .getScans(this.pageIndex() + 1, this.pageSize(), filters, this.scanTarget)
            .subscribe();
    }

    applyFilters() {
        this.pageIndex.set(0);
        this.loadData();
    }

    resetFilters() {
        this.activeFilters = { ...EMPTY_FILTERS };
        this.pageIndex.set(0);
        this.loadData();
    }

    onPaginatorEvent(event: PageEvent) {
        if (event.pageIndex === this.pageIndex() && event.pageSize === this.pageSize()) {
            return;
        }
        this.pageIndex.set(event.pageIndex);
        this.pageSize.set(event.pageSize);
        this.loadData();
    }

    onPageSizeChange(pageSize: number): void {
        if (!pageSize || pageSize === this.pageSize()) return;
        this.pageIndex.set(0);
        this.pageSize.set(pageSize);
        this.loadData();
    }

    goToNewScan() {
        this._router.navigate([`${this.basePath}/new`]);
    }

    goToDetail(id: string) {
        this._router.navigate([this.basePath, id]);
    }

    onImageError(scanId: string): void {
        if (!scanId || this.failedImageIds().has(scanId)) return;
        const next = new Set(this.failedImageIds());
        next.add(scanId);
        this.failedImageIds.set(next);
    }

    hasImageFailed(scanId: string): boolean {
        return Boolean(scanId && this.failedImageIds().has(scanId));
    }

    getScanName(scan: DocumentValidation): string {
        const ocr = scan.OCRExtraction as Record<string, unknown> | undefined;
        if (!ocr) return '';
        const legal = String(ocr['legalName'] ?? ocr['companyName'] ?? ocr['razonSocial'] ?? '');
        if (legal) return legal.trim();
        const first = String(ocr['firstName'] ?? '');
        const last = String(ocr['lastName'] ?? '');
        if (first || last) return `${first} ${last}`.trim();
        return String(ocr['fullName'] ?? '');
    }

    formatDate(date: string | undefined): string {
        if (!date) return '-';
        return DateTime.fromISO(date).toFormat('MMM dd, yyyy HH:mm');
    }

    getScanLiveness(scan: DocumentValidation): { isLive: boolean; score: number } | null {
        const liv = resolveDocumentLivenessObject(scan.documentLiveness);
        if (!liv) return null;
        return {
            isLive: Boolean(liv.isLive),
            score: normalizeLivenessPercent(liv.aggregatedScore),
        };
    }

    getStatusDotClass(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED') return 'bg-emerald-500';
        if (status === 'ASSESSING') return 'bg-zinc-400';
        return 'bg-rose-500';
    }

    getStatusColor(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED' || status === 'ASSESSING') {
            return 'border border-zinc-200/90 bg-white/95 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-100';
        }
        return 'border border-rose-200/90 bg-rose-50/95 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/90 dark:text-rose-200';
    }

    getStatusLabel(status: string): string {
        if (status === 'ACTIVE' || status === 'ACTIVE_BUT_UNVERIFIED') return 'smartScan.statusActive';
        if (status === 'ASSESSING') return 'smartScan.statusAssessing';
        return 'smartScan.statusFailed';
    }

    getMethodLabel(method: string): string {
        if (method === 'SCAN_AGENT') return 'smartScan.methodScanAgent';
        if (method === 'SCAN_STUDIO') return 'smartScan.methodScanStudio';
        if (method === 'SCAN_PROMPT') return 'smartScan.methodScanPrompt';
        return method;
    }
}
