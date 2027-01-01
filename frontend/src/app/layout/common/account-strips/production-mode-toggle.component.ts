import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoModule } from '@jsverse/transloco';
import { take } from 'rxjs/operators';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';
import { AccountMode, AccountModeDialogComponent } from './account-mode-dialog.component';

/** Below this width the choice opens as a sheet at the bottom of the screen. Same as Tailwind `sm`. */
const PHONE_MAX_WIDTH = 599;

/**
 * Names the account mode (Production or Sandbox) in the app shell header, on every screen size.
 * Opens the choice; the mode only changes after the person confirms it there.
 */
@Component({
    selector: 'production-mode-toggle',
    standalone: true,
    imports: [MatIconModule, MatProgressSpinnerModule, TranslocoModule],
    template: `
        @if (env.isAuthenticated()) {
            <button
                #trigger
                type="button"
                class="mode-button"
                [class.mode-button--sandbox]="!env.productionModeOn()"
                aria-haspopup="dialog"
                [attr.aria-label]="
                    ('accountEnv.toggle.aria' | transloco) + ': ' + (label | transloco)
                "
                [disabled]="env.sandboxToggleLoading()"
                (click)="choose(trigger)"
            >
                @if (env.sandboxToggleLoading()) {
                    <mat-spinner diameter="14"></mat-spinner>
                } @else if (env.productionModeOn()) {
                    <span class="mode-button__dot" aria-hidden="true"></span>
                } @else {
                    <mat-icon aria-hidden="true">science</mat-icon>
                }
                <span>{{ label | transloco }}</span>
                <mat-icon aria-hidden="true">expand_more</mat-icon>
            </button>
        }
    `,
    styleUrl: './production-mode-toggle.component.scss',
})
export class ProductionModeToggleComponent {
    readonly env = inject(AccountEnvironmentService);
    private readonly _dialog = inject(MatDialog);

    get label(): string {
        return this.env.productionModeOn()
            ? 'accountEnv.toggle.productionLabel'
            : 'accountEnv.toggle.sandboxLabel';
    }

    choose(trigger: HTMLElement): void {
        const phone = window.innerWidth <= PHONE_MAX_WIDTH;
        const button = trigger.getBoundingClientRect();
        const pageWidth = document.documentElement.clientWidth;

        this._dialog
            .open<AccountModeDialogComponent, void, AccountMode>(AccountModeDialogComponent, {
                panelClass: ['account-mode-dialog', ...(phone ? ['account-mode-dialog--sheet'] : [])],
                ariaLabelledBy: 'account-mode-title',
                autoFocus: 'input:checked',
                width: phone ? '100vw' : '390px',
                maxWidth: '100vw',
                position: phone
                    ? { bottom: '0' }
                    : {
                          top: `${button.bottom + 8}px`,
                          right: `${Math.max(pageWidth - button.right, 8)}px`,
                      },
            })
            .afterClosed()
            .pipe(take(1))
            .subscribe((mode) => {
                if (mode) this.env.toggleProductionMode(mode === 'production');
            });
    }
}
