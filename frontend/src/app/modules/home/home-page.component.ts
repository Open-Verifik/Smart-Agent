import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { HomeComponent } from './home.component';
import { HomePreviousComponent } from './previous/home-previous.component';

/** Home in the design that is chosen. */
@Component({
    selector: 'app-home-page',
    standalone: true,
    imports: [DesignSwitchComponent, HomeComponent, HomePreviousComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (screen.isNew()) {
            <app-home />
        } @else {
            @if (screen.available) {
                <div class="flex justify-end px-4 pt-4 sm:px-6"><design-switch /></div>
            }
            <app-home-previous />
        }
    `,
    host: { class: 'block w-full min-w-0' },
})
export class HomePageComponent {
    readonly screen = inject(ScreenDesignService);
}
