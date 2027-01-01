import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    DestroyRef,
    HostListener,
    Input,
    OnInit,
    inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';

import { SmartAccessSetupService } from '../../smart-access-setup.service';
import { AccessClassicPreviewComponent, type ClassicPreviewMethods } from './access-classic-preview.component';
import { AccessDoorPreviewComponent, type DoorPreviewWay } from './access-door-preview.component';
import type { AccessProjectLike } from '../../smart-access-setup.service';
import {
    VERIFY_FONT_HREF,
    VERIFY_STYLE_COLOR_DEFAULTS,
    VerifyStyleId,
    parseVerifyStyle,
} from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-style';

type DeviceType = 'desktop' | 'tablet' | 'mobile';
type Branding = NonNullable<AccessProjectLike['branding']>;

const PHONE_GATEWAYS = ['both', 'sms', 'whatsapp'] as const;

/**
 * Side-by-side mock of the customer-facing sign-in screen for Smart Access.
 *
 * Mirrors the Smart Enroll preview shell (toolbar, device toggle, fullscreen)
 * but renders a sign-in card themed live by the wizard's `branding`,
 * `projectFlow.onboardingSettings.verifyStyle`, and the enabled methods from
 * `projectFlow.loginSettings`.
 */
@Component({
    selector: 'access-sign-in-preview',
    standalone: true,
    imports: [AccessClassicPreviewComponent, AccessDoorPreviewComponent, CommonModule, MatButtonModule, MatIconModule, TranslocoModule],
    templateUrl: './access-sign-in-preview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessSignInPreviewComponent implements OnInit {
    @Input() branding: Branding | null = null;
    @Input() form!: FormGroup;
    /** Used when the form has no linked projects of its own. */
    @Input() linkedProjects: Array<{ allowSignUpRedirect?: boolean }> = [];

    /** For a narrow column: always the phone view, until it is opened in full screen. */
    @Input() isCompact = false;

    private _setup = inject(SmartAccessSetupService);
    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);

    deviceType: DeviceType = 'tablet';
    isFullscreen = false;

    ngOnInit(): void {
        this._loadStyleFonts();
        this._setup.stepIndex$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
            this._cdr.markForCheck();
        });
        this.form?.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
            this._cdr.markForCheck();
        });
    }

    /** The look of the classic sign-in. 'a' is what a project gets when none is saved. */
    get verifyStyleId(): VerifyStyleId {
        return parseVerifyStyle(this.form?.get('projectFlow.onboardingSettings.verifyStyle')?.value) ?? 'a';
    }

    /** Effective branding object: caller/form value layered over style & service defaults. */
    get effectiveBranding(): Branding {
        const formBranding = (this.form?.get('branding')?.value as Branding | null) || {};
        return {
            ...this._setup.defaultBranding,
            ...VERIFY_STYLE_COLOR_DEFAULTS[this.verifyStyleId],
            ...(this.branding || {}),
            ...formBranding,
        } as Branding;
    }

    get hasDeviceChoice(): boolean {
        return !this.isCompact || this.isFullscreen;
    }

    get shownDevice(): DeviceType {
        return this.hasDeviceChoice ? this.deviceType : 'mobile';
    }

    /** Live login settings group from the wizard form. */
    get loginSettings(): FormGroup | null {
        return (this.form?.get('projectFlow.loginSettings') as FormGroup) || null;
    }

    get isDoor(): boolean {
        return this.loginSettings?.get('signInDesign')?.value === 'door';
    }

    get appName(): string {
        return `${this.form?.get('name')?.value ?? ''}`.trim();
    }

    /** The door asks how to get in, so it lists ways instead of showing a form. */
    get doorWays(): DoorPreviewWay[] {
        const ways: Array<[DoorPreviewWay, boolean]> = [
            ['face', this.faceLivenessEnabled || this.humanAuthnEnabled],
            ['passkey', this.passkeysEnabled],
            ['code', this.emailEnabled || this.phoneEnabled],
            ['link', this.magicLinkEnabled],
        ];
        return ways.filter(([, isOn]) => isOn).map(([way]) => way);
    }

    get phoneEnabled(): boolean {
        return !!this.loginSettings?.get('phone')?.value;
    }

    get emailEnabled(): boolean {
        return !!this.loginSettings?.get('email')?.value;
    }

    get magicLinkEnabled(): boolean {
        return !!this.loginSettings?.get('magicLink')?.value;
    }

    get faceLivenessEnabled(): boolean {
        return !!this.loginSettings?.get('faceLiveness')?.value;
    }

    get passkeysEnabled(): boolean {
        return !!this.loginSettings?.get('allowPasskeys')?.value;
    }

    get humanAuthnEnabled(): boolean {
        return !!this.loginSettings?.get('humanId')?.value;
    }

    get classicMethods(): ClassicPreviewMethods {
        const gateway = `${this.loginSettings?.get('phoneGateway')?.value ?? ''}`;
        return {
            email: this.emailEnabled,
            face: this.faceLivenessEnabled,
            humanId: this.humanAuthnEnabled,
            magicLink: this.magicLinkEnabled,
            passkey: this.passkeysEnabled,
            phone: this.phoneEnabled ? PHONE_GATEWAYS.find((name) => name === gateway) ?? 'none' : null,
        };
    }

    /** The sign-in page only invites people to register when a linked project takes sign-ups. */
    get showSignUp(): boolean {
        const linked = this.form?.get('projectFlow.security.linkedProjects')?.value ?? this.linkedProjects;
        return Array.isArray(linked) && linked.some((item) => item?.allowSignUpRedirect === true);
    }

    setDeviceType(device: DeviceType): void {
        this.deviceType = device;
        this._cdr.markForCheck();
    }

    toggleFullscreen(): void {
        this.isFullscreen = !this.isFullscreen;
        /** Lock document scroll while in fullscreen. */
        document.body.style.overflow = this.isFullscreen ? 'hidden' : '';
        this._cdr.markForCheck();
    }

    @HostListener('document:keydown.escape')
    onEscapeClose(): void {
        if (!this.isFullscreen) return;
        this.toggleFullscreen();
    }

    private _loadStyleFonts(): void {
        if (typeof document === 'undefined' || document.getElementById('verify-style-fonts')) return;

        const preconnect = document.createElement('link');
        preconnect.rel = 'preconnect';
        preconnect.href = 'https://fonts.googleapis.com';
        document.head.appendChild(preconnect);

        const files = document.createElement('link');
        files.rel = 'preconnect';
        files.href = 'https://fonts.gstatic.com';
        files.crossOrigin = 'anonymous';
        document.head.appendChild(files);

        const sheet = document.createElement('link');
        sheet.id = 'verify-style-fonts';
        sheet.rel = 'stylesheet';
        sheet.href = VERIFY_FONT_HREF;
        document.head.appendChild(sheet);
    }
}
