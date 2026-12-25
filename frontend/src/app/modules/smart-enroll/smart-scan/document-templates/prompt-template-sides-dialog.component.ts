import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TranslocoModule } from '@jsverse/transloco';
import { SmartScanService } from '../smart-scan.service';
import type { PromptTemplate } from '../smart-scan.types';

export interface PromptTemplateSidesDialogData {
    templateId: string;
    name: string;
    requiresBackSide: boolean;
}

export interface PromptTemplateSidesDialogResult {
    requiresBackSide: boolean;
    template?: PromptTemplate;
}

@Component({
    selector: 'prompt-template-sides-dialog',
    standalone: true,
    imports: [
        MatButtonModule,
        MatDialogModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        TranslocoModule,
    ],
    templateUrl: './prompt-template-sides-dialog.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PromptTemplateSidesDialogComponent {
    private _dialogRef = inject(MatDialogRef<PromptTemplateSidesDialogComponent, PromptTemplateSidesDialogResult>);
    private _scanService = inject(SmartScanService);
    private _cdr = inject(ChangeDetectorRef);
    readonly data = inject<PromptTemplateSidesDialogData>(MAT_DIALOG_DATA);

    requiresBackSide = this.data.requiresBackSide;
    saving = false;
    errorKey = '';

    onRequiresBackSideChange(checked: boolean): void {
        this.requiresBackSide = checked;
    }

    save(): void {
        if (this.saving) return;
        this.saving = true;
        this.errorKey = '';
        this._dialogRef.disableClose = true;
        this._scanService
            .updatePromptTemplate(this.data.templateId, {
                requiresBackSide: this.requiresBackSide,
            })
            .subscribe({
                next: (response) => {
                    this._dialogRef.close({
                        requiresBackSide: response.data?.requiresBackSide ?? this.requiresBackSide,
                        template: response.data,
                    });
                },
                error: () => {
                    this.saving = false;
                    this.errorKey = 'smartScan.templatesCatalog.sidesSaveError';
                    this._dialogRef.disableClose = false;
                    this._cdr.markForCheck();
                },
            });
    }
}
