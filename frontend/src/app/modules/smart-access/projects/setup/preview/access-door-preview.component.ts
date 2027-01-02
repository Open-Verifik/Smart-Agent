import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

import { V4ArtComponent } from 'app/modules/smart-enroll/projects/setup/preview/preview-v4/v4-art.component';
import { backdropOf, backdropPalette } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { doorPalette, glassSheet } from './door-palette.util';
import type { PreviewChannels, PreviewContact, PreviewStep, PreviewWay } from './sign-in-steps.util';

const KEY_ICON = 'M12 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 12h9M18 12v3.5M15 12v2.5';
const MAIL_ICON = 'M3.5 6.5h17v11h-17ZM4 7l8 6 8-6';
const PHONE_ICON = 'M9.2 2.5h5.6A2.2 2.2 0 0 1 17 4.7v14.6a2.2 2.2 0 0 1-2.2 2.2H9.2A2.2 2.2 0 0 1 7 19.3V4.7A2.2 2.2 0 0 1 9.2 2.5ZM11 18.5h2';

const ICONS: Record<PreviewWay, string> = {
    face: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M8.8 14.5c1.8 1.7 4.6 1.7 6.4 0',
    passkey: KEY_ICON,
    code: MAIL_ICON,
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
};

const SEAL =
    'M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z';

/** The face step finds the face, then asks for a turn to each side. */
const FACE_TEXTS: Partial<Record<PreviewStep, { title: string; tip: string }>> = {
    face: { title: 'face_title', tip: 'face_center' },
    turnLeft: { title: 'turn_left', tip: 'turn_tip' },
    turnRight: { title: 'turn_right', tip: 'turn_tip' },
};

/** The hosted sign-in in the door design, small, one screen at a time. Nothing typed or tapped here is sent. */
@Component({
    selector: 'access-door-preview',
    standalone: true,
    imports: [NgTemplateOutlet, PageBackdropComponent, TranslocoModule, V4ArtComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './access-door-preview.component.scss',
    templateUrl: './access-door-preview.component.html',
})
export class AccessDoorPreviewComponent {
    app = input('');
    backgroundStyle = input<string | null | undefined>('');
    canSwitch = input(false);
    channels = input<PreviewChannels>({ email: true, link: false, phone: false });
    color = input<string | null | undefined>('');
    contact = input<PreviewContact>('email');
    /** SMS and WhatsApp are two buttons. */
    hasTwoGateways = input(false);
    /** Drawn inside a device, at the sizes of the hosted page. */
    isFramed = input(false);
    isWide = input(false);
    logo = input('');
    showSignUp = input(false);
    step = input<PreviewStep>('first');
    way = input<PreviewWay | null>(null);
    ways = input<PreviewWay[]>([]);

    contactChange = output<PreviewContact>();
    next = output<void>();
    pick = output<PreviewWay>();
    restart = output<void>();

    readonly boxes = [0, 1, 2, 3, 4, 5];
    readonly icons = ICONS;
    readonly seal = SEAL;

    private readonly _host: HTMLElement = inject(ElementRef).nativeElement;

    readonly backdrop = computed(() => backdropOf(this.backgroundStyle()));
    readonly faceTexts = computed(() => FACE_TEXTS[this.step()]);
    readonly language = inject(TranslocoService).getActiveLang().slice(0, 2).toUpperCase();
    readonly hasOtherWays = computed(() => this.ways().length > 1);
    readonly isEmail = computed(() => this.contact() === 'email');
    readonly palette = computed(() => {
        const palette = doorPalette(this.color());

        const glass = backdropPalette(this.backdrop(), palette);

        if (this.backdrop() !== 'solid') glass['--sheet'] = glassSheet(this.backdrop(), glass['--on']);

        return { ...palette, ...glass };
    });
    /** What the round window of the door shows. */
    readonly windowIcon = computed(() => {
        const step = this.step();

        if (step === 'passkey') return KEY_ICON;
        if (step === 'contact' && this.way() === 'face') return ICONS.face;
        if (step === 'contact' || step === 'code' || step === 'sent') return this.isEmail() ? MAIL_ICON : PHONE_ICON;

        return '';
    });

    subKey(way: PreviewWay): string {
        if (way === 'face' || way === 'passkey') return `way_${way}_sub`;
        if (way === 'link') return 'by_email';

        const { email, phone } = this.channels();

        return email && phone ? 'way_code_sub' : email ? 'by_email' : 'by_phone';
    }

    /** The code goes by itself once it is whole, as on the hosted page. */
    onCode(field: HTMLInputElement): void {
        field.value = field.value.replace(/\D/g, '').slice(0, 6);

        if (field.value.length === 6) this.move(() => this.next.emit());
    }

    /** The button that was tapped goes away with its screen, so the keyboard follows to the next one. */
    move(go: () => void): void {
        go();
        setTimeout(() => this._host.querySelector<HTMLElement>('.title')?.focus({ preventScroll: true }));
    }

    onPick(way: PreviewWay): void {
        this.move(() => this.pick.emit(way));
    }

    onNext(event?: Event): void {
        event?.preventDefault();
        this.move(() => this.next.emit());
    }

    onRestart(): void {
        this.move(() => this.restart.emit());
    }

    onSwitch(): void {
        this.move(() => this.contactChange.emit(this.isEmail() ? 'phone' : 'email'));
    }
}
