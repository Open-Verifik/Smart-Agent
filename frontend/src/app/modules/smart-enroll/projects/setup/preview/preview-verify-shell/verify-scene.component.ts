import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';

import { Backdrop } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { V4ArtComponent } from '../preview-v4/v4-art.component';
import { scenePalette, VerifyBackground, VerifyHero } from './verify-scene';
import { VerifyStyleId } from './verify-style';

const range = (count: number): number[] => Array.from({ length: count }, (_, index) => index);

/** Uneven rings, as in a tree trunk. */
const ring = (r: number): string =>
    `M${400 - r} 400C${400 - r} ${400 - r * 1.08} ${400 + r * 0.9} ${400 - r * 1.12} ${400 + r} ${400 - r * 0.06}` +
    `C${400 + r * 1.06} ${400 + r * 0.9} ${400 - r * 0.8} ${400 + r * 1.16} ${400 - r} 400Z`;

/** What stands beside each step: the background the project chose, and on it a drawing of what the step is about. */
@Component({
    selector: 'verify-scene',
    standalone: true,
    imports: [CommonModule, PageBackdropComponent, V4ArtComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { '[attr.data-background]': 'background', '[attr.data-look]': 'look', '[attr.data-hero]': 'hero' },
    styleUrls: ['./verify-scene.component.scss'],
    templateUrl: './verify-scene.component.html',
})
export class VerifySceneComponent implements OnChanges {
    @Input() look: VerifyStyleId = 'a';
    @Input() background: VerifyBackground = 'scene';
    @Input() hero: VerifyHero | null = null;
    /** Which step it is, written big behind Editorial. */
    @Input() step = 1;
    @Input() button: string | null = null;
    @Input() buttonText: string | null = null;
    @Input() picture = '';
    @Input() pictureColor = '';
    /** The project asks for them, so they are drawn. */
    @Input() hasDocument = true;
    @Input() hasFace = true;
    /** The ways in of a sign-in page. */
    @Input() codeBy: 'email' | 'phone' = 'email';
    @Input() hasCode = true;
    @Input() hasKey = true;
    @Input() categories: string[] = [];
    @Input() category = '';
    @Input() country = '';
    @Input() side: 'front' | 'back' = 'front';
    /** Photos of this person, which take the place of the drawings. */
    @Input() photo: string | null = null;
    @Input() selfie: string | null = null;
    @Input() isWrong = false;
    @Output() photoFailed = new EventEmitter<void>();
    @Output() selfieFailed = new EventEmitter<void>();

    readonly rings = range(15).map((index) => ring(70 + index * 38));
    readonly marks = range(72);
    readonly petals = range(12);
    readonly ticks = range(60);
    readonly dots = [92, 128, 164, 236, 272, 308];
    colors: Record<string, string> = {};

    ngOnChanges(): void {
        this.colors = scenePalette(this.background, this.look, this.button, this.buttonText);
    }

    get backdrop(): Backdrop | null {
        return this.background === 'scene' || this.background === 'plain' || this.background === 'picture' ? null : this.background;
    }

    /** How many things to draw when someone signs in. */
    get ways(): number {
        return [this.hasFace, this.hasCode, this.hasKey].filter(Boolean).length;
    }

    get isDark(): boolean {
        return this.colors['--sc-on'] === '#ffffff';
    }

    get kind(): 'front' | 'back' | 'passport' {
        if (this.category === 'passport') return 'passport';

        return this.side;
    }

    get cards(): string[] {
        return ['passport', 'government_id', 'license'].filter((category) => !this.categories.length || this.categories.includes(category));
    }
}
