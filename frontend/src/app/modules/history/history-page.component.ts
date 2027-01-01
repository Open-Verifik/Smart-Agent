import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { HistoryComponent } from './history.component';
import { RequestHistoryComponent } from './request-history/request-history.component';

/** The request history. Requests paid from a wallet have their own list. */
@Component({
    selector: 'history-page',
    standalone: true,
    imports: [HistoryComponent, RequestHistoryComponent],
    template: `
        @if (isWallet()) {
            <history />
        } @else {
            <request-history />
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'flex flex-auto min-w-0 w-full' },
})
export class HistoryPageComponent {
    private readonly _route = inject(ActivatedRoute);
    readonly isWallet = toSignal(
        this._route.queryParamMap.pipe(map((params) => params.get('view') === 'x402')),
        { initialValue: this._route.snapshot.queryParamMap.get('view') === 'x402' }
    );
}
