import { Component, computed, inject, signal } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';
import { StaffPermissionService } from '../../../core/permissions';

export type AccountMode = 'production' | 'sandbox';

/**
 * Explains Production and Sandbox and asks before switching, because the mode applies to the
 * whole account: a stray tap used to turn live API requests into simulated ones.
 * Closes with the mode to switch to, or nothing.
 */
@Component({
    selector: 'account-mode-dialog',
    standalone: true,
    imports: [MatDialogModule, MatIconModule, TranslocoModule],
    template: `
        <div class="account-mode">
            <div>
                <h2 id="account-mode-title" class="account-mode__title">
                    {{ 'accountEnv.mode.title' | transloco }}
                </h2>
                <p class="account-mode__text">{{ 'accountEnv.mode.scope' | transloco }}</p>
            </div>

            <div class="account-mode__options" role="radiogroup" aria-labelledby="account-mode-title">
                @for (mode of modes; track mode) {
                    <label
                        class="account-mode__option account-mode__option--{{ mode }}"
                        [class.account-mode__option--selected]="selected() === mode"
                        [class.account-mode__option--disabled]="isDisabled(mode)"
                    >
                        <input
                            type="radio"
                            name="account-mode"
                            [value]="mode"
                            [checked]="selected() === mode"
                            [disabled]="isDisabled(mode)"
                            (change)="selected.set(mode)"
                        />
                        <span>
                            <strong class="account-mode__name">
                                @if (mode === 'sandbox') {
                                    <mat-icon aria-hidden="true">science</mat-icon>
                                } @else {
                                    <span class="account-mode__dot" aria-hidden="true"></span>
                                }
                                {{ 'accountEnv.toggle.' + mode + 'Label' | transloco }}
                            </strong>
                            <span class="account-mode__text">{{
                                'accountEnv.mode.' + mode + 'Text' | transloco
                            }}</span>
                        </span>
                    </label>
                }
            </div>

            @if (blockedReason(); as reason) {
                <p class="account-mode__text" role="note">{{ reason | transloco }}</p>
            }

            <div class="account-mode__actions">
                <button type="button" class="account-mode__cancel" (click)="close()">
                    {{ (changed() ? 'accountEnv.mode.cancel' : 'accountEnv.mode.close') | transloco }}
                </button>
                @if (changed()) {
                    <button type="button" class="account-mode__confirm" (click)="close(selected())">
                        {{ 'accountEnv.mode.' + selected() + 'Cta' | transloco }}
                    </button>
                }
            </div>
        </div>
    `,
    styleUrl: './account-mode-dialog.component.scss',
})
export class AccountModeDialogComponent {
    readonly env = inject(AccountEnvironmentService);
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _dialogRef = inject(
        MatDialogRef<AccountModeDialogComponent, AccountMode | undefined>
    );

    readonly modes: readonly AccountMode[] = ['production', 'sandbox'];
    readonly current = computed<AccountMode>(() =>
        this.env.productionModeOn() ? 'production' : 'sandbox'
    );
    readonly selected = signal<AccountMode>(this.current());
    readonly changed = computed(() => this.selected() !== this.current());

    readonly blockedReason = computed(() => {
        if (!this._permissions.can('apiKeys', 'manageKeys')) return 'accountEnv.mode.locked';
        if (this.env.productionToggleDisabled()) return 'accountEnv.toggle.tooltipDisabled';
        return '';
    });

    isDisabled(mode: AccountMode): boolean {
        return !!this.blockedReason() && mode !== this.current();
    }

    close(mode?: AccountMode): void {
        this._dialogRef.close(mode);
    }
}
