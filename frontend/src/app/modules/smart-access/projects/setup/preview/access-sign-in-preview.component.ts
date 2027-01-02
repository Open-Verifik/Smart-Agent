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
import { AccessDoorPreviewComponent } from './access-door-preview.component';
import { doorLook, isVerifikProject, type DoorLook } from './door-look.util';
import { DeviceFrameComponent, type PreviewDevice } from './device-frame.component';
import {
    canSwitchContact,
    contactFor,
    defaultWay,
    formWay,
    previewSteps,
    type PreviewChannels,
    type PreviewContact,
    type PreviewStep,
    type PreviewWay,
} from './sign-in-steps.util';
import type { AccessProjectLike } from '../../smart-access-setup.service';
import {
    VERIFY_FONT_HREF,
    VERIFY_STYLE_COLOR_DEFAULTS,
    VerifyStyleId,
    parseVerifyStyle,
} from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-style';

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
    imports: [AccessClassicPreviewComponent, AccessDoorPreviewComponent, CommonModule, DeviceFrameComponent, MatButtonModule, MatIconModule, TranslocoModule],
    templateUrl: './access-sign-in-preview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessSignInPreviewComponent implements OnInit {
    @Input() branding: Branding | null = null;
    @Input() form!: FormGroup;
    /** Verifik's own projects have a fixed look on the hosted page. */
    @Input() projectId: string | null | undefined = null;
    /** Used when the form has no linked projects of its own. */
    @Input() linkedProjects: Array<{ allowSignUpRedirect?: boolean }> = [];

    /** For a narrow column: always the phone view, until it is opened in full screen. */
    @Input() isCompact = false;

    private _setup = inject(SmartAccessSetupService);
    private _cdr = inject(ChangeDetectorRef);
    private _destroyRef = inject(DestroyRef);

    /** What someone picked. Until then, a column shows the phone and the full screen shows the computer. */
    private _device: PreviewDevice | null = null;
    isFullscreen = false;

    private _at = 0;
    private _contact: PreviewContact = 'email';
    private _isOnDoor = false;
    private _way: PreviewWay | null = null;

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

    get look(): DoorLook {
        const { backgroundStyle, buttonColor, logo } = this.effectiveBranding;

        return doorLook(this.projectId, { app: this.appName, backgroundStyle, color: buttonColor, logo: logo || '' });
    }

    get hasFixedLook(): boolean {
        return this.isDoor && isVerifikProject(this.projectId);
    }

    get hasDeviceChoice(): boolean {
        return !this.isCompact || this.isFullscreen;
    }

    get shownDevice(): PreviewDevice {
        if (!this.hasDeviceChoice) return 'mobile';

        return this._device ?? (this.isFullscreen ? 'desktop' : 'mobile');
    }

    /** A column is about as wide as a phone, so the page takes it all instead of being shrunk. */
    get fillsRoom(): boolean {
        return this.shownDevice === 'mobile' && !this.isFullscreen;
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
    get doorWays(): PreviewWay[] {
        const ways: Array<[PreviewWay, boolean]> = [
            ['face', this.faceLivenessEnabled || this.humanAuthnEnabled],
            ['passkey', this.passkeysEnabled],
            ['code', this.emailEnabled || this.phoneEnabled],
            ['link', this.magicLinkEnabled],
        ];
        return ways.filter(([, isOn]) => isOn).map(([way]) => way);
    }

    /** The way someone picked on the screen, while the project still has it on. */
    get way(): PreviewWay | null {
        const way = this._isPickStillOn ? this._way : defaultWay(this.isDoor, this.doorWays);

        return this.isDoor ? way : formWay(way, this._contact, this.channels);
    }

    get steps(): PreviewStep[] {
        return previewSteps(this.isDoor, this.doorWays, this.way);
    }

    /** Changing the design or turning off the way in starts again from the first screen. */
    get stepNumber(): number {
        return this._isPickStillOn ? Math.min(this._at, this.steps.length - 1) : 0;
    }

    get step(): PreviewStep {
        return this.steps[this.stepNumber];
    }

    get channels(): PreviewChannels {
        return { email: this.emailEnabled, link: this.magicLinkEnabled, phone: this.phoneEnabled };
    }

    /** The form shows both as tabs, whatever the way in. */
    get tabContact(): PreviewContact {
        return this._contact;
    }

    get canSwitchContact(): boolean {
        return canSwitchContact(this.way, this.channels);
    }

    get contact(): PreviewContact {
        return contactFor(this.way, this._contact, this.channels);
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

    goTo(stepNumber: number, way = this.way): void {
        this._at = Math.max(0, stepNumber);
        this._isOnDoor = this.isDoor;
        this._way = way;
        this._cdr.markForCheck();
    }

    pickWay(way: PreviewWay): void {
        this.goTo(1, way);
    }

    setContact(contact: PreviewContact): void {
        this._contact = contact;
        // The form's tabs go back to the form.
        if (!this.isDoor) this._at = 0;
        this._cdr.markForCheck();
    }

    setDevice(device: PreviewDevice): void {
        this._device = device;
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

    private get _isPickStillOn(): boolean {
        return !!this._way && this._isOnDoor === this.isDoor && this.doorWays.includes(this._way);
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
