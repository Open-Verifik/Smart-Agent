import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { V4ArtComponent } from 'app/modules/smart-enroll/projects/setup/preview/preview-v4/v4-art.component';
import { type VerifyBackground, type VerifyHero, verifyBackgroundOf } from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-scene';
import { VerifySceneComponent } from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-scene.component';
import {
    DEFAULT_VERIFY_LOGO_METRICS,
    type VerifyStyleId,
    resolveLogoMetrics,
} from 'app/modules/smart-enroll/projects/setup/preview/preview-verify-shell/verify-style';

import { type ClassicPreviewBranding, classicPreviewVars } from './classic-preview-style.util';
import type { PreviewContact, PreviewStep, PreviewWay } from './sign-in-steps.util';

export interface ClassicPreviewMethods {
    email: boolean;
    face: boolean;
    humanId: boolean;
    magicLink: boolean;
    passkey: boolean;
    phone: 'both' | 'none' | 'sms' | 'whatsapp' | null;
}

/**
 * The hosted sign-in page in the looks A to F. Follows the page's own layout: the look's artwork left of the
 * form, or above it on a phone or tablet, one filled button, and every other way in as the same outlined button.
 * While a code or a link is on its way, the page is only about that.
 */
@Component({
    selector: 'access-classic-preview',
    standalone: true,
    imports: [MatIconModule, NgTemplateOutlet, TranslocoModule, V4ArtComponent, VerifySceneComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './access-classic-preview.component.scss',
    templateUrl: './access-classic-preview.component.html',
})
export class AccessClassicPreviewComponent {
    @Input() branding: ClassicPreviewBranding = {};
    /** Whether the email or the phone is asked for. */
    @Input() contact: PreviewContact = 'email';
    @Input() device: 'desktop' | 'mobile' | 'tablet' = 'tablet';
    @Input() methods: ClassicPreviewMethods = {
        email: true,
        face: false,
        humanId: false,
        magicLink: false,
        passkey: false,
        phone: null,
    };
    @Input() showSignUp = false;
    @Input() step: PreviewStep = 'first';
    @Input() styleId: VerifyStyleId = 'a';

    @Output() contactChange = new EventEmitter<PreviewContact>();
    @Output() pick = new EventEmitter<PreviewWay>();
    @Output() restart = new EventEmitter<void>();

    readonly boxes = [0, 1, 2, 3, 4, 5];

    private readonly _cdr = inject(ChangeDetectorRef);
    private readonly _transloco = inject(TranslocoService);

    logoSize = DEFAULT_VERIFY_LOGO_METRICS;

    get vars(): Record<string, string> {
        return classicPreviewVars(this.styleId, this.branding);
    }

    get language(): string {
        return this._transloco.getActiveLang().slice(0, 2).toUpperCase();
    }

    get hasEmail(): boolean {
        return this.methods.email || this.methods.magicLink;
    }

    get tab(): PreviewContact {
        if (!this.methods.phone) return 'email';
        return this.hasEmail ? this.contact : 'phone';
    }

    get maskedContact(): string {
        return this.tab === 'email' ? 'a••@example.com' : '+57 ••• ••• 4567';
    }

    get hasContact(): boolean {
        return this.hasEmail || !!this.methods.phone;
    }

    get hasOtherWay(): boolean {
        return this.methods.humanId || this.methods.face || this.methods.passkey;
    }

    /** The code screen offers a way back only when there is another way in. */
    get hasOtherWays(): boolean {
        return [this.hasEmail, this.methods.phone, this.methods.humanId || this.methods.face, this.methods.passkey].filter(Boolean).length > 1;
    }

    /** The live page checks the face on a page of its own, which has no artwork. */
    get hasStage(): boolean {
        return this.step !== 'face';
    }

    get headline(): string {
        if (this.step === 'code') return 'smartAccessSignIn.preview.form.code_title';

        return this.step === 'sent' ? 'smartAccessSignIn.preview.form.link_title' : 'smartAccessProjects.signIn.title_2';
    }

    get picture(): string {
        return (this.branding.image || this.branding.rightImage || '').trim();
    }

    get stageBackground(): VerifyBackground {
        return verifyBackgroundOf(this.branding.backgroundStyle, !!this.picture);
    }

    get stageHero(): VerifyHero {
        if (this.step === 'code') return this.tab === 'email' ? 'mail' : 'message';

        return this.step === 'sent' ? 'link' : 'access';
    }

    onLogoLoad(event: Event): void {
        const image = event.target as HTMLImageElement;
        this.logoSize = resolveLogoMetrics(image.naturalWidth, image.naturalHeight);
        this._cdr.markForCheck();
    }
}
