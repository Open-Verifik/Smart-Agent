import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import type { EnrollProject } from '../smart-enroll-projects.types';

export interface ProjectDeleteDialogData {
    project: EnrollProject;
}

@Component({
    selector: 'smart-enroll-project-delete-dialog',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatDialogModule,
        MatIconModule,
        MatProgressSpinnerModule,
        TranslocoModule,
    ],
    templateUrl: './project-delete-dialog.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDeleteDialogComponent {
    data = inject<ProjectDeleteDialogData>(MAT_DIALOG_DATA);
    private _dialogRef = inject(
        MatDialogRef<ProjectDeleteDialogComponent, { deleted: boolean } | undefined>
    );
    private _projectsService = inject(SmartEnrollProjectsService);
    private _transloco = inject(TranslocoService);

    deleting = signal(false);
    errorMessage = signal<string | null>(null);

    confirmDelete(): void {
        const id = this.data.project?._id;
        if (!id || this.deleting()) return;

        this.deleting.set(true);
        this.errorMessage.set(null);

        this._projectsService.deleteProject(id).subscribe({
            next: () => {
                this.deleting.set(false);
                this._dialogRef.close({ deleted: true });
            },
            error: (err) => {
                this.deleting.set(false);
                this.errorMessage.set(
                    err?.error?.message ||
                        this._transloco.translate('smartEnrollProjects.deleteDialog.error')
                );
            },
        });
    }

    close(): void {
        this._dialogRef.close();
    }
}
