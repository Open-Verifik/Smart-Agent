import { NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';

import { Backdrop, backdropOf } from 'app/shared/backdrop/backdrop';
import { PageBackdropComponent } from 'app/shared/backdrop/page-backdrop.component';
import { v4Palette } from 'app/modules/smart-enroll/projects/setup/preview/preview-v4/v4-palette';
import { CompanyFileComponent } from './company-file.component';
import { CompanyBackground, streetColors } from './company-scene';
import { CompanySceneComponent } from './company-scene.component';

/** The page drawn very small, to choose from: the file on its background, and a question beside it. */
@Component({
    selector: 'company-cover',
    standalone: true,
    imports: [CompanyFileComponent, CompanySceneComponent, NgStyle, PageBackdropComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true' },
    styles: [
        `
            :host {
                position: relative;
                display: flex;
                isolation: isolate;
                overflow: hidden;
                border-radius: 12px;
                background: #fff;
            }

            .side {
                position: relative;
                display: grid;
                flex: 0 0 52%;
                place-items: center;
                isolation: isolate;
                overflow: hidden;
                background: var(--field);
            }

            .side.is-clear {
                background: none;
            }

            company-file {
                width: 56%;
            }

            .page {
                display: flex;
                flex: 1;
                flex-direction: column;
                justify-content: center;
                gap: 7px;
                min-width: 0;
                padding: 0 9%;
                background: #fff;
            }

            .page.is-sheet {
                margin: 5px 5px 5px 0;
                border-radius: 9px;
            }

            i {
                display: block;
                height: 6px;
                border-radius: 3px;
                background: #3f3d3a;
            }

            i + i {
                width: 62%;
                height: 4px;
                background: #cfccc8;
            }

            b {
                height: 13px;
                margin-top: 5px;
                border-radius: 5px;
                background: #ffd23f;
            }
        `,
    ],
    template: `
        @if (gradient !== 'solid') {
            <page-backdrop [backdrop]="gradient" [color]="colors['--field']" [isDark]="colors['--on-field'] === '#ffffff'"></page-backdrop>
        }
        <span class="side" [class.is-clear]="gradient !== 'solid'" [ngStyle]="colors">
            @if (background === 'scene' || background === 'picture') {
                <company-scene size="small" [background]="background" [lit]="2" [picture]="picture"></company-scene>
            }
            <company-file [done]="['company', 'papers']"></company-file>
        </span>
        <span class="page" [class.is-sheet]="gradient !== 'solid'"><i></i><i></i><b></b></span>
    `,
})
export class CompanyCoverComponent implements OnChanges {
    @Input() background: CompanyBackground = 'scene';
    @Input() color = '';
    @Input() picture = '';

    colors: Record<string, string> = {};
    gradient: Backdrop = 'solid';

    ngOnChanges(): void {
        const palette = v4Palette(this.color);

        this.colors = { ...palette, ...streetColors(palette['--field'], palette['--on-field']) };
        this.gradient = backdropOf(this.background);
    }
}
