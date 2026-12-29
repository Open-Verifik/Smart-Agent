import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ScreenDesignService, type ScreenDesign } from './screen-design.service';

/** Swaps a redesigned screen between today's design and the new one. Shows nothing in production. */
@Component({
    selector: 'design-switch',
    standalone: true,
    imports: [TranslocoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrls: ['./design-switch.component.scss'],
    template: `
        @if (screen.available) {
            <div class="switch" role="group" [attr.aria-label]="'designSwitch.label' | transloco">
                @for (option of options; track option) {
                    <button
                        type="button"
                        [class.is-new]="option === 'new'"
                        [attr.aria-pressed]="screen.design() === option"
                        (click)="screen.choose(option)"
                    >
                        {{ 'designSwitch.' + option | transloco }}
                    </button>
                }
            </div>
        }
    `,
})
export class DesignSwitchComponent {
    readonly screen = inject(ScreenDesignService);
    readonly options: ScreenDesign[] = ['today', 'new'];
}
