import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { SmartAccessPromoComponent } from 'app/modules/subscription-plans/smart-access-promo/smart-access-promo.component';
import { HumanIdSpotlightComponent } from 'app/shared/components/humanid-spotlight/humanid-spotlight.component';
import { VerifikNewYearGreetingComponent } from 'app/shared/components/new-year-greeting/new-year-greeting.component';
import { VerifikSnowfallComponent } from 'app/shared/components/snowfall/snowfall.component';
import { environment } from 'environments/environment';
import { NgApexchartsModule } from 'ng-apexcharts';
import { catchError, of } from 'rxjs';
import { HomeGetStartedComponent } from '../get-started/get-started.component';
import { HomeNotificationBannersComponent } from '../home-notification-banners/home-notification-banners.component';
import { HomeComponent } from '../home.component';
import type { UsageTotals } from '../home.service';
import { OnboardingQuestsComponent } from '../onboarding-quests/onboarding-quests.component';
import { UsageGlobeComponent } from '../usage-globe/usage-globe.component';

const LOW_CREDITS = 25;

/** Home as it was before the redesign of December 2026: same data, its own layout. */
@Component({
    selector: 'app-home-previous',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        NgApexchartsModule,
        RouterLink,
        TranslocoModule,
        HomeNotificationBannersComponent,
        HomeGetStartedComponent,
        OnboardingQuestsComponent,
        UsageGlobeComponent,
        VerifikNewYearGreetingComponent,
        VerifikSnowfallComponent,
        HumanIdSpotlightComponent,
        SmartAccessPromoComponent,
    ],
    templateUrl: './home-previous.component.html',
    styleUrls: ['./home-previous.component.scss'],
})
export class HomePreviousComponent extends HomeComponent implements OnInit {
    readonly pendingManualReviewsCount = signal(0);

    readonly lowCreditsBalance = computed(() => {
        const credits = this.userCredits();
        return credits !== null && credits < LOW_CREDITS ? credits : null;
    });

    readonly bringBackExampleReceived = computed(() => 50 * (this.bringBackOffer()?.multiplier ?? 2));

    override ngOnInit(): void {
        super.ngOnInit();
        if (this.isAuthenticated()) this._loadPendingReviews();
    }

    getTotals(): UsageTotals {
        return this._homeService.getAggregatedTotals();
    }

    private _loadPendingReviews(): void {
        const token = localStorage.getItem('accessToken');
        const canRead = this._staffPerms.canAny([
            ['smartEnrollRecords', 'read'],
            ['smartEnrollProjects', 'read'],
            ['humanAuthn', 'read'],
        ]);
        if (!token || !canRead) return;

        this._homeHttp
            .get<{ total?: number; data?: unknown[] }>(`${environment.apiUrl}/v2/app-registrations`, {
                headers: { Authorization: `Bearer ${token}` },
                params: { where_status: 'NEEDS_MANUAL_VERIFICATION', perPage: '1', page: '1' },
            })
            .pipe(catchError(() => of(null)))
            .subscribe((res) => this.pendingManualReviewsCount.set(res?.total ?? res?.data?.length ?? 0));
    }
}
