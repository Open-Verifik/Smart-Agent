import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChanges,
    ViewEncapsulation,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { Subject } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import { RetentionPolicyFormComponent } from 'app/core/data-retention/retention-policy-form.component';
import type { RetentionPolicy } from 'app/core/data-retention/retention.model';
import { DataRetentionService } from 'app/core/data-retention/data-retention.service';
import { HasStaffPermissionDirective } from 'app/core/permissions';
import { defaultRetentionPolicy, policyFromStored, type StoredRetention } from 'app/core/data-retention/retention.util';
import { SettingsService } from '../settings.service';
import { SettingsBusinessAccountEmptyStateComponent } from '../shared/settings-business-account-empty-state.component';
import { getBusinessUserClientId } from '../utils/settings-business-user.util';

/**
 * Account-level data retention editor.
 * Loads `ClientSettings.data` and saves only `{ client, data }`.
 */
@Component({
    selector: 'app-data-retention-settings',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        TranslocoModule,
        SettingsBusinessAccountEmptyStateComponent,
        HasStaffPermissionDirective,
        RetentionPolicyFormComponent,
    ],
    templateUrl: './data-retention-settings.component.html',
    styleUrl: './data-retention-settings.component.scss',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataRetentionSettingsComponent implements OnInit, OnChanges, OnDestroy {
    @Input() user: unknown = null;
    @Output() userChange = new EventEmitter<unknown>();

    private _destroy$ = new Subject<void>();

    loading = true;
    saving = false;
    savingBiometricStorage = false;
    loaded = false;
    settingsDocId: string | null = null;
    biometricStorageEnabled = false;
    biometricStorageGraceEndsAt: string | null = null;
    policy: RetentionPolicy = defaultRetentionPolicy();

    constructor(
        private _settingsService: SettingsService,
        private _retentionService: DataRetentionService,
        private _snackBar: MatSnackBar,
        private _transloco: TranslocoService,
        private _cdr: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.loadSettings();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['user'] && !changes['user'].firstChange) {
            this.loadSettings();
        }
    }

    ngOnDestroy(): void {
        this._destroy$.next();
        this._destroy$.complete();
    }

    /** Business client id for the signed-in user, when the account is linked. */
    get userClientId(): string | undefined {
        return getBusinessUserClientId(this.user);
    }

    /** Loads the current account policy. A missing `data` block keeps the store default. */
    loadSettings(): void {
        const clientId = this.userClientId;
        if (!clientId) {
            this.loading = false;
            this.loaded = true;
            this._cdr.markForCheck();
            return;
        }

        this.loading = true;
        this._cdr.markForCheck();

        this._settingsService
            .getBillingConfig(clientId)
            .pipe(
                takeUntil(this._destroy$),
                finalize(() => {
                    this.loading = false;
                    this.loaded = true;
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: (res) => {
                    const doc = res?.data as
                        | {
                              _id?: string;
                              data?: StoredRetention;
                              biometricStorageEnabled?: boolean;
                              biometricStorageGraceEndsAt?: string | null;
                          }
                        | undefined;
                    this.settingsDocId = doc?._id || null;
                    this.biometricStorageEnabled = doc?.biometricStorageEnabled === true;
                    this.biometricStorageGraceEndsAt = doc?.biometricStorageGraceEndsAt || null;
                    this.applyLoadedPolicy(doc?.data);
                },
                error: () => this.notify('settings.dataRetention.loadError', 4000),
            });
    }

    /**
     * Saves the retention policy. The request body is only `{ client, data }`.
     * Billing fields from the loaded ClientSettings document are not sent.
     */
    saveSettings(): void {
        const clientId = this.userClientId;
        if (!clientId || this.saving) return;

        this.saving = true;
        this._cdr.markForCheck();

        this._retentionService
            .saveClientRetention(clientId, this.policy)
            .pipe(
                takeUntil(this._destroy$),
                finalize(() => {
                    this.saving = false;
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: (res) => {
                    const saved = (res?.data as { data?: StoredRetention } | undefined)?.data;
                    if (saved) this.applyLoadedPolicy(saved);
                    this.notify('settings.dataRetention.savedSuccess', 3000);
                },
                error: () => this.notify('settings.dataRetention.saveError', 4000),
            });
    }

    /** Replaces the form policy from an API document. */
    onPolicyChange(policy: RetentionPolicy): void {
        this.policy = policy;
        this._cdr.markForCheck();
    }

    /** Toggle optional $10/GB/month biometric face storage (disabled by default; HumanID requires zero storage). */
    onToggleBiometricStorage(enabled: boolean): void {
        const clientId = this.userClientId;
        if (!clientId || this.savingBiometricStorage) return;

        const previous = this.biometricStorageEnabled;
        this.biometricStorageEnabled = enabled;
        this.savingBiometricStorage = true;
        this._cdr.markForCheck();

        const req$ = this.settingsDocId
            ? this._settingsService.updateClientSettings(this.settingsDocId, {
                  biometricStorageEnabled: enabled,
              })
            : this._settingsService.saveBillingConfig({
                  client: clientId,
                  biometricStorageEnabled: enabled,
              });

        req$
            .pipe(
                takeUntil(this._destroy$),
                finalize(() => {
                    this.savingBiometricStorage = false;
                    this._cdr.markForCheck();
                })
            )
            .subscribe({
                next: (res) => {
                    if (res?.data?._id) this.settingsDocId = res.data._id;
                    this.biometricStorageEnabled = res?.data?.biometricStorageEnabled === true;
                    this._snackBar.open(
                        this.biometricStorageEnabled
                            ? 'Biometric face storage enabled ($10/GB/month billed from Credits).'
                            : 'Zero-face-storage mode active (recommended with HumanID).',
                        'OK',
                        { duration: 3500 }
                    );
                },
                error: () => {
                    this.biometricStorageEnabled = previous;
                    this._snackBar.open('Could not update biometric storage setting.', 'OK', {
                        duration: 4000,
                    });
                },
            });
    }

    private applyLoadedPolicy(stored: StoredRetention | undefined): void {
        this.policy = policyFromStored(stored) ?? defaultRetentionPolicy();
        this._cdr.markForCheck();
    }

    private notify(key: string, duration: number): void {
        this._snackBar.open(this._transloco.translate(key), undefined, { duration });
    }
}
