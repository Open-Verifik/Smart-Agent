import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    computed,
    effect,
    ElementRef,
    EventEmitter,
    inject,
    input,
    Output,
    signal,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import {
    FleetCountryChoice,
    getFleetCountryFlag,
    getFleetCountryPlaceholders,
} from '../fleet-country.util';
import { FleetDialogBackdropTracker, syncModalDialog } from '../fleet-modal-dialog.util';
import { FleetAsset, SmartFleetService } from '../smart-fleet.service';
import {
    buildFailedRowsCsv,
    buildImportTemplateCsv,
    BulkImportPreviewResult,
    FleetImportEntityType,
    FleetImportRejectionRow,
    parseBulkImportPreview,
} from './fleet-asset-drawer.util';

@Component({
    selector: 'fleet-bulk-import-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TranslocoModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSnackBarModule,
    ],
    templateUrl: './fleet-bulk-import-dialog.component.html',
    styleUrls: ['./fleet-bulk-import-dialog.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class FleetBulkImportDialogComponent implements AfterViewInit {
    private _fleetService = inject(SmartFleetService);
    private _transloco = inject(TranslocoService);
    private _snackBar = inject(MatSnackBar);
    private _backdrop = new FleetDialogBackdropTracker();
    private _viewReady = signal(false);

    @ViewChild('importDialog') private _importDialog?: ElementRef<HTMLDialogElement>;
    @ViewChild('fileInput') private _fileInput?: ElementRef<HTMLInputElement>;

    open = input<boolean>(false);
    initialEntityType = input<FleetImportEntityType>('vehicle');
    countryOptions = input<FleetCountryChoice[]>([]);

    @Output() closed = new EventEmitter<void>();
    @Output() imported = new EventEmitter<{ imported: number; total: number }>();

    entityType = signal<FleetImportEntityType>('vehicle');
    country = signal<string>('co');
    isDragging = signal(false);
    isImporting = signal(false);

    selectedFileName = signal<string | null>(null);
    selectedFileFormat = signal<'csv' | 'xlsx' | 'jsonl' | null>(null);
    selectedFileContent = signal<string | null>(null);
    preview = signal<BulkImportPreviewResult | null>(null);

    rejections = signal<FleetImportRejectionRow[]>([]);
    lastImportSummary = signal<{ imported: number; total: number } | null>(null);
    errorMessage = signal<string | null>(null);

    liveCountries = computed(() => {
        const list = this.countryOptions().filter((entry) => entry.available);

        return list.length ? list : [{ code: 'co', available: true }];
    });

    upcomingCountryCodes = computed(() =>
        this.countryOptions()
            .filter((entry) => !entry.available)
            .map((entry) => entry.code.toUpperCase())
    );

    acceptedExtensions = computed(() =>
        this.entityType() === 'driver' ? '.csv,.jsonl' : '.csv,.xlsx,.jsonl'
    );

    canSubmit = computed(() => {
        if (this.isImporting() || !this.selectedFileContent() || !this.selectedFileFormat()) return false;

        const fmt = this.selectedFileFormat();

        if (fmt === 'xlsx') return this.entityType() === 'vehicle';

        const prev = this.preview();

        return Boolean(prev && prev.validCount > 0);
    });

    constructor() {
        effect(() => {
            const isOpen = this.open();
            const initial = this.initialEntityType();

            if (isOpen) {
                this.entityType.set(initial);
                this._resetState();
            }
        });

        effect(() => {
            const ready = this._viewReady();
            const isOpen = this.open();

            if (!ready) return;

            syncModalDialog(this._importDialog?.nativeElement, isOpen);
        });
    }

    ngAfterViewInit(): void {
        this._viewReady.set(true);
    }

    private _resetState(): void {
        this.isDragging.set(false);
        this.selectedFileName.set(null);
        this.selectedFileFormat.set(null);
        this.selectedFileContent.set(null);
        this.preview.set(null);
        this.rejections.set([]);
        this.lastImportSummary.set(null);
        this.errorMessage.set(null);
        if (this._fileInput?.nativeElement) {
            this._fileInput.nativeElement.value = '';
        }
    }

    setEntityType(next: FleetImportEntityType): void {
        if (this.isImporting() || this.entityType() === next) return;

        this.entityType.set(next);
        this.errorMessage.set(null);
        this.rejections.set([]);
        this.lastImportSummary.set(null);

        const content = this.selectedFileContent();
        const format = this.selectedFileFormat();

        if (content && format) {
            if (next === 'driver' && format === 'xlsx') {
                this.clearFile();
                this.errorMessage.set(this._transloco.translate('smartFleet.importModal.driverFormatNotice'));
            } else if (format === 'csv' || format === 'jsonl') {
                this.preview.set(parseBulkImportPreview(content, format, next));
            }
        }
    }

    getCountryFlag(code: string): string {
        return getFleetCountryFlag(code);
    }

    countryLabel(code: string): string {
        return this._transloco.translate(`smartFleet.countries.${code}`);
    }

    downloadTemplate(): void {
        const placeholders = getFleetCountryPlaceholders(this.country());
        const csv = buildImportTemplateCsv(this.entityType(), placeholders);
        const filename =
            this.entityType() === 'driver'
                ? 'fleet-drivers-template.csv'
                : 'fleet-vehicles-template.csv';

        this._downloadCsvBlob(csv, filename);
    }

    downloadFailedRows(): void {
        const items = this.rejections();

        if (!items.length) return;

        const csv = buildFailedRowsCsv(items);

        this._downloadCsvBlob(csv, 'fleet-import-failed-rows.csv');
    }

    dismissRejections(): void {
        this.rejections.set([]);
    }

    triggerFileBrowser(): void {
        if (this.isImporting()) return;

        this._fileInput?.nativeElement.click();
    }

    clearFile(): void {
        this.selectedFileName.set(null);
        this.selectedFileFormat.set(null);
        this.selectedFileContent.set(null);
        this.preview.set(null);
        this.errorMessage.set(null);
        if (this._fileInput?.nativeElement) {
            this._fileInput.nativeElement.value = '';
        }
    }

    onDragOver(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        if (!this.isImporting()) this.isDragging.set(true);
    }

    onDragLeave(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging.set(false);
    }

    onDrop(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        this.isDragging.set(false);

        if (this.isImporting()) return;

        const file = event.dataTransfer?.files?.[0];

        if (file) this._readFile(file);
    }

    onFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (file) this._readFile(file);

        input.value = '';
    }

    private _readFile(file: File): void {
        const extension = file.name.split('.').pop()?.toLowerCase();
        const format: 'csv' | 'xlsx' | 'jsonl' | null =
            extension === 'xlsx'
                ? 'xlsx'
                : extension === 'jsonl'
                  ? 'jsonl'
                  : extension === 'csv'
                    ? 'csv'
                    : null;

        if (!format) {
            this.errorMessage.set(this._transloco.translate('smartFleet.importModal.unsupportedFile'));

            return;
        }

        if (this.entityType() === 'driver' && format === 'xlsx') {
            this.errorMessage.set(this._transloco.translate('smartFleet.importModal.driverFormatNotice'));

            return;
        }

        this.errorMessage.set(null);
        this.rejections.set([]);
        this.lastImportSummary.set(null);

        const reader = new FileReader();

        reader.onload = () => {
            const content = String(reader.result ?? '');

            this.selectedFileName.set(file.name);
            this.selectedFileFormat.set(format);
            this.selectedFileContent.set(content);

            if (format === 'csv' || format === 'jsonl') {
                this.preview.set(parseBulkImportPreview(content, format, this.entityType()));
            } else {
                this.preview.set(null);
            }
        };

        if (format === 'xlsx') reader.readAsDataURL(file);
        else reader.readAsText(file);
    }

    async submitImport(): Promise<void> {
        if (!this.canSubmit()) return;

        const format = this.selectedFileFormat()!;
        const content = this.selectedFileContent()!;

        this.isImporting.set(true);
        this.errorMessage.set(null);
        this.rejections.set([]);
        this.lastImportSummary.set(null);

        try {
            if (this.entityType() === 'vehicle') {
                const response = await firstValueFrom(
                    this._fleetService.importAssets({
                        content,
                        format,
                        country: this.country(),
                    })
                );
                const result = response.data;
                const rejected: FleetImportRejectionRow[] = (result.rejected ?? []).map((item) => ({
                    rowIndex: item.rowIndex,
                    plate: item.plate,
                    reason: item.reason,
                }));

                this._finishImport(result.imported, result.totalRows, rejected);
            } else {
                await this._importDriversClientBatch();
            }
        } catch (err) {
            console.error('[SmartFleet] bulk import error', err);
            const detail = (err as { error?: { message?: string } })?.error?.message;
            const fallback = this._transloco.translate('smartFleet.assets.importFailed');

            this.errorMessage.set(detail ? `${fallback}: ${detail}` : fallback);
        } finally {
            this.isImporting.set(false);
        }
    }

    private async _importDriversClientBatch(): Promise<void> {
        const parsed = this.preview()?.parsedRows ?? [];
        const rejected: FleetImportRejectionRow[] = [];
        let createdCount = 0;

        for (const row of parsed) {
            if (!row.valid) {
                rejected.push({
                    rowIndex: row.rowIndex,
                    identifier: row.primaryId !== '-' ? row.primaryId : row.secondaryLabel,
                    reason: row.errorKey ? this._transloco.translate(row.errorKey) : 'invalid_row',
                });
                continue;
            }

            const metadata: Record<string, unknown> = {};

            if (row.licenseCategory) metadata['licenseCategory'] = row.licenseCategory;
            if (row.assignedPlate) metadata['assignedPlate'] = row.assignedPlate;

            const payload: FleetAsset = {
                type: 'driver',
                country: this.country(),
                nickname: row.nickname,
                ownerDocumentType: row.documentType,
                ownerDocumentNumber: row.documentNumber,
                group: row.group || undefined,
                notes: row.notes || undefined,
                metadata,
            };

            try {
                await firstValueFrom(this._fleetService.createAsset(payload));
                createdCount += 1;
            } catch (err) {
                const detail = (err as { error?: { message?: string; code?: string } })?.error;
                const reason = detail?.message || detail?.code || 'create_failed';

                rejected.push({
                    rowIndex: row.rowIndex,
                    identifier: row.primaryId,
                    reason,
                });
            }
        }

        this._finishImport(createdCount, parsed.length, rejected);
    }

    private _finishImport(importedCount: number, totalRows: number, rejected: FleetImportRejectionRow[]): void {
        this.rejections.set(rejected);
        this.lastImportSummary.set({ imported: importedCount, total: totalRows });

        if (importedCount > 0) {
            this.imported.emit({ imported: importedCount, total: totalRows });
            this._snackBar.open(
                this._transloco.translate('smartFleet.importModal.importedToast', {
                    imported: importedCount,
                    total: totalRows,
                }),
                undefined,
                { duration: 4500 }
            );
        }

        if (rejected.length === 0 && importedCount > 0) {
            this.closed.emit();
        }
    }

    closeModal(): void {
        if (this.isImporting()) return;

        this.closed.emit();
    }

    onNativeClose(): void {
        if (this.open()) {
            this.closed.emit();
        }
    }

    onPointerDown(event: PointerEvent): void {
        this._backdrop.onPointerDown(event, this._importDialog?.nativeElement);
    }

    onPointerUp(event: PointerEvent): void {
        if (this._backdrop.shouldDismissOnPointerUp(event, this._importDialog?.nativeElement)) {
            this.closeModal();
        }
    }

    private _downloadCsvBlob(csv: string, filename: string): void {
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = filename;
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
}
