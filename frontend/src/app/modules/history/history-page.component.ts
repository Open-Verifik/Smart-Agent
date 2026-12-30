import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { map } from 'rxjs';
import { HistoryComponent } from './history.component';
import { RequestHistoryComponent } from './request-history/request-history.component';

/** The history in the design that was chosen. Requests paid from a wallet keep today's list. */
@Component({
    selector: 'history-page',
    standalone: true,
    imports: [HistoryComponent, RequestHistoryComponent],
    template: `
        @if (isNew()) {
            <request-history />
        } @else {
            <history />
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'flex flex-auto min-w-0 w-full' },
})
export class HistoryPageComponent {
    private readonly _screen = inject(ScreenDesignService);
    private readonly _route = inject(ActivatedRoute);
    private readonly _wallet = toSignal(
        this._route.queryParamMap.pipe(map((params) => params.get('view') === 'x402')),
        { initialValue: this._route.snapshot.queryParamMap.get('view') === 'x402' }
    );
    readonly isNew = computed(() => this._screen.isNew() && !this._wallet());
}
