import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { StaffPermissionService } from 'app/core/permissions';
import { UsageHistoryComponent } from '../usage-history/usage-history.component';
import { UsageReportComponent } from '../usage-report/usage-report.component';

export const USAGE_TABS = ['period', 'product', 'charges', 'centers'] as const;
export type UsageTab = (typeof USAGE_TABS)[number];

/** What the account used and what it cost, in one page: by period, by product, each charge and per cost center. */
@Component({
    selector: 'settings-usage',
    standalone: true,
    imports: [RouterLink, TranslocoPipe, UsageHistoryComponent, UsageReportComponent],
    templateUrl: './usage.component.html',
    styleUrls: ['../../../core/screen-design/admin-look.scss', './usage.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsageComponent {
    private readonly _permissions = inject(StaffPermissionService);
    private readonly _route = inject(ActivatedRoute);
    private readonly _router = inject(Router);

    readonly user = input<unknown>(null);

    private readonly _params = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });

    /** The statement of the cost centers is for people who can export. */
    readonly tabs = computed(() =>
        USAGE_TABS.filter(
            (tab) => tab !== 'centers' || this._permissions.can('billingUsage', 'export')
        )
    );
    readonly tab = computed<UsageTab>(
        () => this.tabs().find((tab) => tab === this._params().get('tab')) ?? 'period'
    );

    /** The address keeps the tab, so a link or going back opens the same one. */
    pick(tab: UsageTab): void {
        void this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { tab: tab === 'period' ? null : tab },
            queryParamsHandling: 'merge',
        });
    }
}
