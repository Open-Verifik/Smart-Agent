import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    SimpleChanges,
    inject,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { Subscription } from 'rxjs';

import { Attachment } from '../../../../../../core/services/attachment.service';
import { FileDropZoneComponent } from '../../../../../../shared/file-drop-zone/file-drop-zone.component';
import { BackgroundStylePickerComponent } from '../../../../../../shared/backdrop/background-style-picker.component';
import { SwatchPickerComponent } from '../../../../../../shared/swatch-picker/swatch-picker.component';
import {
    parseVerifyStyle,
    VERIFY_STYLE_COLOR_DEFAULTS,
    VerifyStyleColorDefaults,
    VerifyStyleId,
} from '../../preview/preview-verify-shell/verify-style';
import { canChooseV4 } from '../../../enrollment-client.util';
import { V4_DEFAULT_FIELD, v4Palette } from '../../preview/preview-v4/v4-palette';
import { contrast } from '../../../../../smart-access/projects/setup/preview/door-palette.util';
import { chosenBackground, VerifyBackgroundPickerComponent } from './verify-background-picker.component';
import { VerifyStylePickerComponent } from '../../../verify-style-picker.component';

type BrandImage = 'logo' | 'logoOnWhite' | 'image';

/** The button color of a project that never chose one. */
const UNSET_BUTTON_COLOR = '#3f3f46';

const HALF_MEGABYTE = 0.5 * 1024 * 1024;
const TWO_MEGABYTES = 2 * 1024 * 1024;

/**
 * Step 5 — User interface (branding logo, banner image, colors).
 *
 * Mirrors verifik-client-panel `SmartEnrollUserInterfaceComponent`:
 * - Logo + Image cards delegate uploads to {@link FileDropZoneComponent},
 *   which posts to `/v2/attachments` and returns a CDN URL stored in the form.
 * - Colors card renders preset palettes via {@link SwatchPickerComponent}.
 */
@Component({
    selector: 'setup-user-interface',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
        TranslocoModule,
        FileDropZoneComponent,
        BackgroundStylePickerComponent,
        VerifyBackgroundPickerComponent,
        SwatchPickerComponent,
        VerifyStylePickerComponent,
    ],
    templateUrl: './user-interface.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupUserInterfaceComponent implements OnInit, OnChanges, OnDestroy {
    @Input() form!: FormGroup;
    @Input() loading = false;
    @Input() saving = false;
    @Input() showFlowOrder?: boolean;
    /** The project signs people in instead of enrolling them. */
    @Input() isSignIn = false;
    /** The door's colors, on the SmartAccess projects that use it. It has no looks, no banner and one color. */
    @Input() doorColors: Record<string, string> | null = null;

    readonly customOverrides = new Set<string>();

    private _cdr = inject(ChangeDetectorRef);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);

    private _isApplyingDefaults = false;
    private _subscriptions: Subscription[] = [];

    ngOnInit(): void {
        this._initSubscriptions();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['form'] && !changes['form'].firstChange) {
            this._initSubscriptions();
        }
    }

    ngOnDestroy(): void {
        this._destroySubscriptions();
    }

    markCustomOverride(field: string): void {
        this.customOverrides.add(field);
    }

    applyStyleDefaults(styleId: unknown): void {
        const validId = parseVerifyStyle(styleId);
        if (!validId || !VERIFY_STYLE_COLOR_DEFAULTS[validId]) return;

        const defaults = VERIFY_STYLE_COLOR_DEFAULTS[validId];
        this._isApplyingDefaults = true;
        try {
            const fields: (keyof VerifyStyleColorDefaults)[] = [
                'buttonColor',
                'buttonTextColor',
                'titleColor',
                'textColor',
                'backgroundColor',
            ];
            for (const field of fields) {
                if (!this.customOverrides.has(field)) {
                    const ctrl = this.brandingFormGroup?.get(field);
                    if (ctrl) {
                        ctrl.setValue(defaults[field]);
                        ctrl.markAsDirty();
                    }
                }
            }
        } finally {
            this._isApplyingDefaults = false;
            this._cdr.markForCheck();
        }
    }

    /** A color the project never picked gives way to v4's blue. A color of its own stays. */
    private _applyV4Defaults(): void {
        const button = this.brandingFormGroup?.get('buttonColor');
        const text = this.brandingFormGroup?.get('buttonTextColor');
        const style = parseVerifyStyle(this.verifyStyleControl?.value);
        const untouched = [UNSET_BUTTON_COLOR, style ? VERIFY_STYLE_COLOR_DEFAULTS[style].buttonColor : ''];

        if (!button || !text || !untouched.includes(String(button.value || '').toLowerCase())) return;

        this._isApplyingDefaults = true;
        try {
            button.setValue(V4_DEFAULT_FIELD);
            button.markAsDirty();
            text.setValue('#ffffff');
            text.markAsDirty();
        } finally {
            this._isApplyingDefaults = false;
        }
    }

    /** The door doesn't ask for the button's text color, but the emailed sign-in link still uses it. */
    private _keepButtonTextReadable(buttonColor: unknown): void {
        const text = this.brandingFormGroup?.get('buttonTextColor');

        if (!/^#[0-9a-f]{6}$/i.test(`${buttonColor}`)) return;

        text?.setValue(contrast('#ffffff', `${buttonColor}`) >= 4.5 ? '#ffffff' : '#0c0a08');
        text?.markAsDirty();
    }

    private _destroySubscriptions(): void {
        this._subscriptions.forEach((sub) => sub.unsubscribe());
        this._subscriptions = [];
    }

    private _initSubscriptions(): void {
        this._destroySubscriptions();
        if (!this.form) return;

        const colorFields: (keyof VerifyStyleColorDefaults)[] = [
            'buttonColor',
            'buttonTextColor',
            'titleColor',
            'textColor',
            'backgroundColor',
        ];

        colorFields.forEach((field) => {
            const ctrl = this.brandingFormGroup?.get(field);
            if (ctrl) {
                const sub = ctrl.valueChanges.subscribe(() => {
                    if (!this._isApplyingDefaults) {
                        this.customOverrides.add(field);
                        if (field === 'buttonColor' && this.isDoor) this._keepButtonTextReadable(ctrl.value);
                    }
                });
                this._subscriptions.push(sub);
            }
        });

        if (this.enrollmentClientControl) {
            const sub = this.enrollmentClientControl.valueChanges.subscribe((client) => {
                if (client === 'v4') this._applyV4Defaults();
                this._cdr.markForCheck();
            });
            this._subscriptions.push(sub);
        }

        if (this.verifyStyleControl) {
            const sub = this.verifyStyleControl.valueChanges.subscribe((styleId) => {
                if (parseVerifyStyle(styleId)) {
                    const clientCtrl = this.enrollmentClientControl;
                    if (clientCtrl && clientCtrl.value !== 'v2') {
                        clientCtrl.setValue('v2');
                        clientCtrl.markAsDirty();
                    }
                }
                this.customOverrides.clear();
                this.applyStyleDefaults(styleId);
            });
            this._subscriptions.push(sub);
        }
    }

    readonly logoMaxSize = HALF_MEGABYTE;
    readonly imageMaxSize = TWO_MEGABYTES;
    readonly imageAccept = '.jpg,.jpeg,.png';

    /**
     * Per-field preset palettes (12 swatches each, ordered as a hue progression
     * so the two-row grid reads as a coordinated set rather than random colors).
     * Tailwind 600-tones for accents, 900-tones for body text, 50/100-tones for
     * surfaces and inverted text on filled buttons.
     */
    readonly titleColors = [
        '#2563eb', '#4f46e5', '#7c3aed', '#9333ea', '#c026d3', '#db2777',
        '#e11d48', '#dc2626', '#ea580c', '#d97706', '#16a34a', '#0891b2',
    ];
    readonly textColors = [
        '#0f172a', '#111827', '#1c1917', '#1e3a8a', '#3730a3', '#4c1d95',
        '#581c87', '#86198f', '#9d174d', '#7f1d1d', '#7c2d12', '#3f3f46',
    ];
    readonly buttonColors = [
        '#2563eb', '#1d4ed8', '#4f46e5', '#6d28d9', '#9333ea', '#db2777',
        '#e11d48', '#dc2626', '#ea580c', '#16a34a', '#0d9488', '#0f172a',
    ];
    /** Where v4 can be chosen, its own blue is one of the swatches. */
    readonly buttonColorsWithV4 = [...this.buttonColors, V4_DEFAULT_FIELD];
    readonly buttonTextColors = [
        '#ffffff', '#f8fafc', '#f1f5f9', '#e0e7ff', '#dbeafe', '#cffafe',
        '#dcfce7', '#fef3c7', '#ffedd5', '#ffe4e6', '#fae8ff', '#f5f5f4',
    ];
    readonly backgroundColors = [
        '#ffffff', '#fafafa', '#f8fafc', '#f0f9ff', '#eff6ff', '#eef2ff',
        '#faf5ff', '#fdf4ff', '#fdf2f8', '#fff1f2', '#fff7ed', '#f0fdf4',
    ];
    readonly imageBackgroundColors = [
        '#ffffff', '#f9fafb', '#f5f5f4', '#e7e5e4', '#f0f9ff', '#dbeafe',
        '#e0e7ff', '#ede9fe', '#fce7f3', '#dcfce7', '#fef3c7', '#ffedd5',
    ];

    get isFormReady(): boolean {
        return !this.loading && !!this.form && !!this.brandingFormGroup;
    }

    get brandingFormGroup(): FormGroup | null {
        return (this.form?.get('branding') as FormGroup) || null;
    }

    get verifyStyleControl(): FormControl | null {
        return (this.form?.get('projectFlow.onboardingSettings.verifyStyle') as FormControl) || null;
    }

    get enrollmentClientControl(): FormControl | null {
        return (this.form?.get('projectFlow.onboardingSettings.enrollmentClient') as FormControl) || null;
    }

    get offersV4(): boolean {
        const target = this.form?.get('target')?.value ?? this.form?.get('projectFlow.target')?.value;

        return canChooseV4(this.form?.get('projectFlow.type')?.value, target);
    }

    /** v4 has no banner and works out every color from the button's, so the rest isn't asked. */
    get isV4(): boolean {
        return this.offersV4 && this.enrollmentClientControl?.value === 'v4';
    }

    get isDoor(): boolean {
        return !!this.doorColors;
    }

    /** These designs work out every other color from the button's and can have a background. */
    get usesOneColor(): boolean {
        return this.isV4 || this.isDoor;
    }

    get colorsHint(): string {
        if (this.isDoor) return 'smartAccessSignIn.design.colors_hint';

        return this.isV4 ? 'smartEnrollProjects.setup.ui.colors.subtitleV4' : 'smartEnrollProjects.setup.ui.colors.subtitle';
    }

    /** The six looks, which always have a background beside the steps. Setups that share this step still have the older pages. */
    get isV3(): boolean {
        const type = this.form?.get('projectFlow.type')?.value;
        const target = this.form?.get('target')?.value ?? this.form?.get('projectFlow.target')?.value;

        if (this.isV4 || target === 'business') return false;

        return type === 'humanAuthn' || (type === 'onboarding' && Boolean(this.enrollmentClientControl?.value === 'v2' || this._savedLook));
    }

    get verifyLook(): VerifyStyleId {
        return this._savedLook || 'a';
    }

    get hasPictureBackground(): boolean {
        return chosenBackground(this.backgroundStyleControl?.value, this.imageValue('image')) === 'picture';
    }

    get backgroundStyleControl(): FormControl | null {
        return (this.brandingFormGroup?.get('backgroundStyle') as FormControl) || null;
    }

    private get _savedLook(): VerifyStyleId | null {
        return parseVerifyStyle(this.verifyStyleControl?.value);
    }

    get v4Colors(): Record<string, string> {
        return v4Palette(this.brandingFormGroup?.get('buttonColor')?.value, this.brandingFormGroup?.get('buttonTextColor')?.value);
    }

    get flowOrderControl(): FormControl | null {
        return (this.form?.get('projectFlow.onboardingSettings.flowOrder') as FormControl) || null;
    }

    /** Only SmartEnroll onboarding flows consume flowOrder (contact_first vs consent_first). */
    get isFlowOrderVisible(): boolean {
        if (this.showFlowOrder !== undefined) return this.showFlowOrder;
        const flowType = `${this.form?.get('projectFlow.type')?.value ?? ''}`.trim();
        return flowType !== 'smartlink' && flowType !== 'login' && flowType !== 'humanAuthn';
    }

    /** A is the default (contact first), stored as an empty value so existing projects stay untouched. */
    selectFlowOrder(order: 'contact_first' | 'consent_first'): void {
        this.flowOrderControl?.setValue(order === 'consent_first' ? 'consent_first' : '');
        this.flowOrderControl?.markAsDirty();
    }

    imageValue(forControl: BrandImage): string | null {
        const v = this.brandingFormGroup?.get(forControl)?.value as string | null | undefined;
        return v || null;
    }

    onAttachmentUploaded(forControl: BrandImage, payload: { attachment: Attachment }): void {
        if (!this.brandingFormGroup) return;
        const ctrl = this.brandingFormGroup.get(forControl);
        ctrl?.setValue(payload?.attachment?.url || '');
        ctrl?.markAsTouched();
        ctrl?.markAsDirty();
        ctrl?.setErrors(null);
        ctrl?.updateValueAndValidity();

        const truncatedName =
            payload?.attachment?.name && payload.attachment.name.length > 50
                ? `${payload.attachment.name.slice(0, 47)}...`
                : payload?.attachment?.name || '';
        this._snack.open(
            this._transloco.translate('smartEnrollProjects.setup.ui.images.uploadedSuccessfully', { name: truncatedName }),
            this._transloco.translate('close'),
            { duration: 3000 }
        );
        this._cdr.markForCheck();
    }

    onUploadError(forControl: BrandImage, payload: { error: string }): void {
        if (!this.brandingFormGroup) return;
        const ctrl = this.brandingFormGroup.get(forControl);
        const message = payload?.error || this._transloco.translate('smartEnrollProjects.setup.ui.images.uploadFailed');
        ctrl?.setErrors({ uploadFailed: message });
        this._snack.open(message, this._transloco.translate('close'), { duration: 3000 });
        this._cdr.markForCheck();
    }

    onFileError(forControl: BrandImage, payload: { file: File; error: string }): void {
        // Inline error already rendered inside the drop zone; mirror as snack for visibility.
        this._snack.open(payload?.error || '', this._transloco.translate('close'), { duration: 3000 });
    }

    clearImage(forControl: BrandImage): void {
        if (!this.brandingFormGroup) return;
        const ctrl = this.brandingFormGroup.get(forControl);
        ctrl?.setValue('');
        ctrl?.markAsDirty();
        ctrl?.markAsTouched();
        ctrl?.setErrors(null);
        ctrl?.updateValueAndValidity();
        this._cdr.markForCheck();
    }
}
