import { Clipboard } from '@angular/cdk/clipboard';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TranslocoPipe } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { SmartEnrollProjectsService, type RestartStep } from '../smart-enroll-projects.service';

export interface NewPhotoDialogData {
    recordId: string;
    name: string;
    email: string;
    /** The photo the open question is about. */
    suggested: RestartStep;
    hasSelfie: boolean;
}

export interface NewPhotoDialogResult {
    sent: 'email' | 'link' | null;
}

/**
 * Asks the person for new photos. The old ones leave the sign-up as soon as the server takes this
 * and nothing brings them back, so the dialog itself is the confirmation.
 */
@Component({
    selector: 'new-photo-dialog',
    standalone: true,
    imports: [MatDialogModule, TranslocoPipe],
    templateUrl: './new-photo-dialog.component.html',
    styleUrls: ['./new-photo-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewPhotoDialogComponent {
    readonly data = inject<NewPhotoDialogData>(MAT_DIALOG_DATA);
    private readonly _ref = inject<MatDialogRef<NewPhotoDialogComponent, NewPhotoDialogResult>>(MatDialogRef);
    private readonly _projects = inject(SmartEnrollProjectsService);
    private readonly _clipboard = inject(Clipboard);

    readonly steps: RestartStep[] = this.data.hasSelfie ? ['document', 'liveness'] : ['document'];
    readonly step = signal<RestartStep>(this.data.hasSelfie ? this.data.suggested : 'document');
    readonly working = signal<'email' | 'link' | null>(null);
    /** The sign-up is open again. Only the link is left to send, and a retry must not restart it twice. */
    readonly restarted = signal(false);
    readonly errorKey = signal<string | null>(null);
    /** Shown to copy by hand when the browser doesn't let the page do it. */
    readonly link = signal('');

    async send(how: 'email' | 'link'): Promise<void> {
        if (this.working()) return;
        this.working.set(how);
        this.errorKey.set(null);
        this._ref.disableClose = true;

        try {
            if (!this.restarted()) {
                await firstValueFrom(this._projects.restartAppRegistration(this.data.recordId, this.step()));
                this.restarted.set(true);
            }
            const response = await firstValueFrom(
                this._projects.resendAppRegistrationLink(this.data.recordId, how === 'email')
            );
            const link = response?.data?.link ?? '';
            if (how === 'email' || (link && this._clipboard.copy(link))) {
                this._ref.close({ sent: how });
                return;
            }
            this.link.set(link);
            this.errorKey.set(`smartEnrollProjects.review.newPhoto.${link ? 'copyByHand' : 'linkFailed'}`);
        } catch {
            this.errorKey.set(`smartEnrollProjects.review.newPhoto.${this.restarted() ? 'linkFailed' : 'failed'}`);
        } finally {
            this.working.set(null);
        }
    }

    close(): void {
        if (this.working()) return;
        this._ref.close(this.restarted() ? { sent: this.link() ? 'link' : null } : undefined);
    }
}
