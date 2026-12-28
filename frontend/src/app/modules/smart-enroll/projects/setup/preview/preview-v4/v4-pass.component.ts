import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

export type V4SealKey = 'contact' | 'email' | 'phone' | 'document' | 'selfie';

export interface V4Seal {
    isDone: boolean;
    key: V4SealKey;
}

export const V4_STEP_ICONS: Record<V4SealKey, string> = {
    contact: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
    email: 'M3.5 6.5h17v11h-17ZM4 7l8 6 8-6',
    phone: 'M8 3.5h8a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM11 17.5h2',
    document: 'M3 6h18v12H3ZM8.5 12a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM5.8 15.3c.4-1.3 1.4-2 2.7-2s2.3.7 2.7 2M14 10h4M14 13.5h3',
    selfie: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M8.8 14.5c1.8 1.7 4.6 1.7 6.4 0',
};

const SEAL =
    'M43.8 24Q45.6 28.3 42.3 31.6Q42.3 36.2 38 38Q36.2 42.3 31.6 42.3Q28.3 45.6 24 43.8Q19.7 45.6 16.4 42.3Q11.8 42.3 10 38Q5.7 36.2 5.7 31.6Q2.4 28.3 4.2 24Q2.4 19.7 5.7 16.4Q5.7 11.8 10 10Q11.8 5.7 16.4 5.7Q19.7 2.4 24 4.2Q28.3 2.4 31.6 5.7Q36.2 5.7 38 10Q42.3 11.8 42.3 16.4Q45.6 19.7 43.8 24Z';

/**
 * The person's pass: it hangs from its strap and fills in with every step of the sign-up.
 * Copied from the sign-up pages (web-sdk `verify-v4`). Change both together, so the preview stays true.
 */
@Component({
    selector: 'v4-pass',
    standalone: true,
    imports: [CommonModule, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./v4-pass.component.scss'],
    template: `
        <div class="pass" *transloco="let t">
            <svg class="pass__strap" viewBox="0 0 100 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path class="pass__strap-back" d="M62 0H84L58 566H44Z" />
                <path class="pass__strap-front" d="M16 0H38L56 566H42Z" />
                <path class="pass__clip" d="M40 556h20v16a10 10 0 0 1-5 8.7V600H45V580.7A10 10 0 0 1 40 572Z" />
            </svg>
            <div class="pass__card">
                <span class="pass__slot" aria-hidden="true"></span>
                <p class="pass__project">
                    <img *ngIf="logo" [class.is-wide]="isLogoWide" [src]="logo" [alt]="project" /><span *ngIf="!logo || !isLogoWide">{{ project }}</span>
                </p>
                <div class="pass__person">
                    <span class="pass__photo" [class.is-set]="photo">
                        <img *ngIf="photo; else silhouette" [src]="photo" alt="" />
                        <ng-template #silhouette>
                            <svg viewBox="0 0 60 72" aria-hidden="true">
                                <circle cx="30" cy="27" r="12" />
                                <path d="M6 72c1-17 11-25 24-25s23 8 24 25Z" />
                            </svg>
                        </ng-template>
                    </span>
                    <p class="pass__name" [class.is-empty]="!name" [class.is-long]="name.length > 22">{{ name || t('smart_enroll.v4.passName') }}</p>
                </div>
                <div class="pass__lines" aria-hidden="true">
                    <p *ngFor="let line of lines" [class.is-empty]="!line">{{ line }}</p>
                </div>
                <ul class="pass__seals">
                    <li *ngFor="let seal of seals; trackBy: trackSeal" class="pass__seal" [class.is-done]="seal.isDone">
                        <span aria-hidden="true">
                            <svg viewBox="0 0 48 48"><path [attr.d]="sealPath" /></svg>
                            <svg viewBox="0 0 24 24"><path [attr.d]="seal.isDone ? check : icons[seal.key]" /></svg>
                        </span>
                        {{ t('smart_enroll.v4.seal.' + seal.key) }}
                    </li>
                </ul>
            </div>
        </div>
    `,
})
export class V4PassComponent {
    /** A wide logo already spells the project's name. */
    @Input() isLogoWide = false;
    @Input() lines: string[] = [];
    @Input() logo: string | null = null;
    @Input() name = '';
    @Input() photo: string | null = null;
    @Input() project = '';
    @Input() seals: V4Seal[] = [];

    readonly check = 'M5 12.5l4.6 4.5L19 7.5';
    readonly icons = V4_STEP_ICONS;
    readonly sealPath = SEAL;

    trackSeal(_index: number, seal: V4Seal): string {
        return seal.key;
    }
}
