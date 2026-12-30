import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

import { backdropOf, backdropPalette } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { doorPalette, glassSheet } from './door-palette.util';

export type DoorPreviewWay = 'face' | 'passkey' | 'code' | 'link';

const ICONS: Record<DoorPreviewWay, string> = {
    face: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M9 9.5v1M15 9.5v1M8.8 14.5c1.8 1.7 4.6 1.7 6.4 0',
    passkey: 'M12 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 12h9M18 12v3.5M15 12v2.5',
    code: 'M3.5 6.5h17v11h-17ZM4 7l8 6 8-6',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
};

/** The hosted sign-in in the door design, small: a white door on the brand color and the ways in. */
@Component({
    selector: 'access-door-preview',
    standalone: true,
    imports: [PageBackdropComponent, TranslocoModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './access-door-preview.component.scss',
    template: `
        <div *transloco="let t" class="page" data-testid="door-preview" [class.is-wide]="isWide()" [attr.data-backdrop]="backdrop() === 'solid' ? null : backdrop()" [style]="palette()">
            @if (backdrop() !== 'solid') {
                <page-backdrop [backdrop]="backdrop()" [color]="palette()['--field']" [isDark]="palette()['--on'] === '#ffffff'"></page-backdrop>
            }
            <div class="stage">
                <div class="door" aria-hidden="true">
                    <div class="leaf">
                        <i class="glass"></i>
                        <div class="sign">
                            <b>{{ app() || t('smartAccessSignIn.preview.app') }}</b>
                            @if (logo()) {
                                <img [src]="logo()" alt="" />
                            }
                        </div>
                        <i class="handle"></i>
                    </div>
                </div>
            </div>
            <div class="text">
                <p class="title">{{ t('smartAccessSignIn.preview.title') }}</p>
                @if (ways().length) {
                    <ul>
                        @for (way of ways(); track way) {
                            <li>
                                <span class="art" [attr.data-way]="way">
                                    <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="icons[way]" /></svg>
                                </span>
                                <b>{{ t('smartAccessSignIn.preview.' + way) }}</b>
                            </li>
                        }
                    </ul>
                } @else {
                    <p>{{ t('smartAccessProjects.signIn.no_methods') }}</p>
                }
            </div>
        </div>
    `,
})
export class AccessDoorPreviewComponent {
    app = input('');
    backgroundStyle = input<string | null | undefined>('');
    color = input<string | null | undefined>('');
    isWide = input(false);
    logo = input('');
    ways = input<DoorPreviewWay[]>([]);

    readonly icons = ICONS;
    readonly backdrop = computed(() => backdropOf(this.backgroundStyle()));
    readonly palette = computed(() => {
        const palette = doorPalette(this.color());

        const glass = backdropPalette(this.backdrop(), palette);

        if (this.backdrop() !== 'solid') glass['--sheet'] = glassSheet(this.backdrop(), glass['--on']);

        return { ...palette, ...glass };
    });
}
