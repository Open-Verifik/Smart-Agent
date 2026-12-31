import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import type {
    BringBackOffer,
    SmartAgentWeekOneUsd50Promotion,
} from '../../../core/user/user.types';

const EXAMPLE_PURCHASE = 50;

/** The recharge offers an account can have: what they give, their conditions and until when. */
@Component({
    selector: 'home-offers',
    standalone: true,
    imports: [DatePipe, MatButtonModule, MatIconModule, RouterLink, TranslocoPipe],
    templateUrl: './home-offers.component.html',
    styleUrls: ['./home-offers.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeOffersComponent {
    readonly bringBack = input<BringBackOffer | null>(null);
    readonly weekOne = input<SmartAgentWeekOneUsd50Promotion | null>(null);

    readonly exampleReceived = computed(
        () => EXAMPLE_PURCHASE * (this.bringBack()?.multiplier ?? 2)
    );
}
