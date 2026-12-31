import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { HomeComponent } from './home.component';
import { HomePreviousComponent } from './previous/home-previous.component';

/**
 * The new Home is approved, so it has no design switch and ignores the choice saved for the other
 * screens. Production keeps the previous Home until its release is approved.
 */
@Component({
    selector: 'app-home-page',
    standalone: true,
    imports: [HomeComponent, HomePreviousComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (approved) {
            <app-home />
        } @else {
            <app-home-previous />
        }
    `,
    host: { class: 'block w-full min-w-0' },
})
export class HomePageComponent {
    readonly approved = inject(ScreenDesignService).available;
}
