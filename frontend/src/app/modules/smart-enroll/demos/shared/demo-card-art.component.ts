import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { DemoId } from '../demo-catalog';

/** Cells of the drawn code, in the three groups that appear one after the other. */
const CODE_CELLS = [
    [3, 0], [4, 1], [3, 2], [0, 3], [2, 3], [4, 3], [6, 3], [1, 4], [3, 4], [5, 4], [3, 5], [4, 6], [6, 5], [5, 6],
].map(([x, y], i) => ({ x: x * 8, y: y * 8, group: (i % 3) + 1 }));

/**
 * A small moving picture of what a demo does, for its card. It is decoration: the card's title and
 * description say the same thing in words.
 */
@Component({
    selector: 'app-demo-card-art',
    standalone: true,
    imports: [NgTemplateOutlet],
    templateUrl: './demo-card-art.component.html',
    styleUrl: './demo-card-art.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true' },
})
export class DemoCardArtComponent {
    readonly demo = input.required<DemoId>();
    readonly codeCells = CODE_CELLS;
    readonly finders = [
        { x: 0, y: 0 },
        { x: 40, y: 0 },
        { x: 0, y: 40 },
    ];
}
