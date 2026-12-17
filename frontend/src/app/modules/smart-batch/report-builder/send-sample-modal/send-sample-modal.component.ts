import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function emailsValidator(control: AbstractControl): ValidationErrors | null {
    const value = (control.value || '').trim();
    if (!value) return { required: true };

    const emails = value.split(',').map((v: string) => v.trim()).filter((v: string) => !!v);
    if (emails.length === 0) return { required: true };

    const invalid = emails.filter((e) => !EMAIL_REGEX.test(e));
    if (invalid.length > 0) return { invalidEmails: { value: invalid } };

    return null;
}

export interface SendSampleModalData {
    defaultSubject: string;
    /** When false, shows "Send Report" instead of "Send Sample Report" (Report Viewer sends real reports). */
    isSample?: boolean;
    allowSendAll?: boolean;
    currentRecordNumber?: number;
    batchRowCount?: number;
}

export interface SendSampleModalResult {
    recipients: string[];
    subject?: string;
    sendAll?: boolean;
}

@Component({
    selector: 'send-sample-modal',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatButtonModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatRadioModule,
        TranslocoModule,
    ],
    template: `
        <div class="flex flex-col w-full max-w-lg bg-white dark:bg-zinc-900">
            <!-- Header -->
            <div class="px-6 pt-6 pb-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div
                            class="w-11 h-11 rounded-xl bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center shadow-xs"
                        >
                            <mat-icon class="!w-5 !h-5 !text-[20px] !text-white dark:!text-zinc-900">send</mat-icon>
                        </div>
                        <div>
                            <h2 class="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                                {{ (isSample ? 'smartReport.sendSampleReport' : 'smartReport.sendReport') | transloco }}
                            </h2>
                            <p class="text-sm text-zinc-500 dark:text-zinc-400">
                                {{ 'smartReport.enterRecipientsAndSubject' | transloco }}
                            </p>
                        </div>
                    </div>
                    <button mat-icon-button (click)="onCancel()" class="!-mr-2 text-zinc-500 dark:text-zinc-400">
                        <mat-icon>close</mat-icon>
                    </button>
                </div>
            </div>

            <!-- Form -->
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="px-6 pb-6 space-y-4">
                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ 'smartReport.recipientEmails' | transloco }}</mat-label>
                    <textarea
                        matInput
                        formControlName="recipients"
                        [placeholder]="'smartReport.recipientsPlaceholder' | transloco"
                        rows="3"
                    ></textarea>
                    <mat-hint>{{ 'smartReport.separateEmailsWithCommas' | transloco }}</mat-hint>
                    @if (form.get('recipients')?.hasError('required') && form.get('recipients')?.touched) {
                        <mat-error>{{ 'smartReport.atLeastOneRecipient' | transloco }}</mat-error>
                    }
                    @if (form.get('recipients')?.hasError('invalidEmails') && form.get('recipients')?.touched) {
                        <mat-error>{{ 'smartReport.enterValidEmails' | transloco }}</mat-error>
                    }
                </mat-form-field>

                <mat-form-field appearance="outline" class="w-full">
                    <mat-label>{{ 'smartReport.subjectOptional' | transloco }}</mat-label>
                    <input matInput formControlName="subject" [placeholder]="subjectPlaceholder" />
                </mat-form-field>

                @if (allowSendAll) {
                    <div class="rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                        <p class="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                            {{ 'smartReport.emailScopeHint' | transloco }}
                        </p>
                        <mat-radio-group formControlName="emailScope" class="flex flex-col gap-2">
                            <mat-radio-button value="current">
                                {{
                                    'smartReport.emailScopeCurrent'
                                        | transloco: { index: currentRecordNumber }
                                }}
                            </mat-radio-button>
                            <mat-radio-button value="all">
                                {{
                                    'smartReport.emailScopeAll'
                                        | transloco: { count: batchRowCount }
                                }}
                            </mat-radio-button>
                        </mat-radio-group>
                    </div>
                }

                <div class="flex gap-2.5 pt-3 justify-end border-t border-zinc-200/85 dark:border-zinc-800">
                    <button
                        type="button"
                        (click)="onCancel()"
                        class="inline-flex min-h-10 items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        {{ 'smartReport.cancel' | transloco }}
                    </button>
                    <button
                        type="submit"
                        [disabled]="form.invalid || form.pending"
                        class="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                    >
                        <mat-icon class="!w-4 !h-4 !text-[16px] !text-white dark:!text-zinc-900">send</mat-icon>
                        {{ (isSample ? 'smartReport.sendSample' : 'smartReport.sendReport') | transloco }}
                    </button>
                </div>
            </form>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
})
export class SendSampleModalComponent {
    private _dialogRef = inject(MatDialogRef<SendSampleModalComponent>);
    private _fb = inject(FormBuilder);
    private _data = inject<SendSampleModalData>(MAT_DIALOG_DATA, { optional: true });
    private _transloco = inject(TranslocoService);

    form: FormGroup;

    get isSample(): boolean {
        return this._data?.isSample !== false;
    }

    get subjectPlaceholder(): string {
        return this.isSample
            ? this._transloco.translate('smartReport.subjectOptionalPlaceholder')
            : this._transloco.translate('smartReport.reportBatchPlaceholder');
    }

    get allowSendAll(): boolean {
        return this._data?.allowSendAll === true;
    }

    get currentRecordNumber(): number {
        return this._data?.currentRecordNumber ?? 1;
    }

    get batchRowCount(): number {
        return this._data?.batchRowCount ?? 1;
    }

    constructor() {
        const defaultSubject =
            this._data?.defaultSubject ||
            (this._data?.isSample === false
                ? this._transloco.translate('smartReport.reportBatchPlaceholder')
                : this._transloco.translate('smartReport.subjectOptionalPlaceholder'));
        this.form = this._fb.group({
            recipients: ['', [emailsValidator]],
            subject: [defaultSubject, []],
            emailScope: ['current'],
        });
    }

    onCancel(): void {
        this._dialogRef.close();
    }

    onSubmit(): void {
        const recipientsControl = this.form.get('recipients');
        if (this.form.invalid || !recipientsControl) return;

        const recipientsRaw = (recipientsControl.value || '')
            .split(',')
            .map((v: string) => v.trim())
            .filter((v: string) => !!v);

        const validRecipients = recipientsRaw.filter((e) => EMAIL_REGEX.test(e));
        if (validRecipients.length === 0) {
            recipientsControl.setErrors(
                recipientsRaw.length === 0 ? { required: true } : { invalidEmails: { value: recipientsRaw } }
            );
            recipientsControl.markAsTouched();
            return;
        }

        const result: SendSampleModalResult = {
            recipients: validRecipients,
            subject: this.form.get('subject')?.value?.trim() || undefined,
            sendAll: this.allowSendAll && this.form.get('emailScope')?.value === 'all',
        };

        this._dialogRef.close(result);
    }
}
