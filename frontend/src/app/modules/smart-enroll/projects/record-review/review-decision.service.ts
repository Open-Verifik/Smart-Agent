import {
    ApplicationRef,
    EnvironmentInjector,
    Injectable,
    computed,
    createComponent,
    inject,
    signal,
    type ComponentRef,
} from '@angular/core';
import { Subject } from 'rxjs';
import { SmartEnrollProjectsService } from '../smart-enroll-projects.service';
import { ReviewDecisionToastComponent } from './review-decision-toast.component';

export const REVIEW_UNDO_MS = 10_000;

export type ReviewDecisionStatus = 'COMPLETED' | 'FAILED';

export interface ReviewDecision {
    recordId: string;
    name: string;
    status: ReviewDecisionStatus;
    /** Takes the reviewer back to the sign-up, after an undo or an error. */
    reopen: () => void;
}

/**
 * Holds an approve or a decline for ten seconds before it is sent.
 *
 * The server tells the customer's system right away and can't take a decision back, so this wait
 * is the only undo there is. It lives outside the page because the reviewer moves on to the next
 * sign-up while it runs.
 */
@Injectable({ providedIn: 'root' })
export class ReviewDecisionService {
    private readonly _projects = inject(SmartEnrollProjectsService);
    private readonly _app = inject(ApplicationRef);
    private readonly _injector = inject(EnvironmentInjector);

    private readonly _pending = signal<ReviewDecision | null>(null);
    private readonly _saving = signal<ReviewDecision[]>([]);
    private _failed: ReviewDecision[] = [];
    private readonly _saved = new Subject<ReviewDecision>();
    private _timer: ReturnType<typeof setTimeout> | null = null;
    private _toast: ComponentRef<ReviewDecisionToastComponent> | null = null;

    readonly pending = this._pending.asReadonly();
    readonly saved$ = this._saved.asObservable();
    /** Sign-ups that are decided here and still wait on the server. */
    readonly decidedIds = computed(() => {
        const pending = this._pending();
        return new Set([...this._saving(), ...(pending ? [pending] : [])].map((decision) => decision.recordId));
    });

    private readonly _onHidden = (): void => {
        if (document.visibilityState === 'hidden') this.sendNow();
    };

    private readonly _onUnload = (event: BeforeUnloadEvent): void => {
        this.sendNow();
        event.preventDefault();
    };

    /** The decision for this sign-up that hasn't reached the server yet. */
    find(recordId: string): ReviewDecision | null {
        const pending = this._pending();
        if (pending?.recordId === recordId) return pending;
        return this._saving().find((decision) => decision.recordId === recordId) ?? null;
    }

    decide(decision: ReviewDecision): void {
        if (this.find(decision.recordId)) return;
        this.sendNow();
        this._clearFailed(decision.recordId);
        this._pending.set(decision);
        this._timer = setTimeout(() => this.sendNow(), REVIEW_UNDO_MS);
        // A phone can stop the page as soon as it is out of sight, and the timer with it.
        document.addEventListener('visibilitychange', this._onHidden);
        window.addEventListener('beforeunload', this._onUnload);
        this._showToast();
    }

    undo(): void {
        const decision = this._takePending();
        decision?.reopen();
    }

    /** Drops a waiting decision without leaving the page, because the reviewer is choosing again. */
    cancel(recordId: string): void {
        if (this._pending()?.recordId === recordId) this._takePending();
    }

    sendNow(): void {
        const decision = this._takePending();
        if (!decision) return;

        this._saving.update((list) => [...list, decision]);
        window.addEventListener('beforeunload', this._warnWhileSaving);
        const done = () => {
            this._saving.update((list) => list.filter((item) => item !== decision));
            if (!this._saving().length) window.removeEventListener('beforeunload', this._warnWhileSaving);
        };

        this._projects.overrideAppRegistrationStatus(decision.recordId, decision.status).subscribe({
            next: () => {
                done();
                this._saved.next(decision);
            },
            error: () => {
                done();
                this._failed = [...this._failed, decision];
                this._showToast();
            },
        });
    }

    private readonly _warnWhileSaving = (event: BeforeUnloadEvent): void => event.preventDefault();

    private _takePending(): ReviewDecision | null {
        const decision = this._pending();
        if (this._timer) clearTimeout(this._timer);
        this._timer = null;
        this._pending.set(null);
        this._refreshToast();
        document.removeEventListener('visibilitychange', this._onHidden);
        window.removeEventListener('beforeunload', this._onUnload);
        return decision;
    }

    private _showToast(): void {
        if (this._toast) return this._refreshToast();
        this._toast = createComponent(ReviewDecisionToastComponent, { environmentInjector: this._injector });
        this._toast.setInput('undoMs', REVIEW_UNDO_MS);
        this._toast.instance.undo.subscribe(() => this.undo());
        this._toast.instance.reopen.subscribe((decision) => {
            this._clearFailed(decision.recordId);
            decision.reopen();
        });
        this._toast.instance.dismiss.subscribe((decision) => this._clearFailed(decision.recordId));
        this._app.attachView(this._toast.hostView);
        document.body.appendChild(this._toast.location.nativeElement);
        this._refreshToast();
    }

    private _clearFailed(recordId: string): void {
        this._failed = this._failed.filter((decision) => decision.recordId !== recordId);
        this._refreshToast();
    }

    private _refreshToast(): void {
        this._toast?.setInput('pending', this._pending());
        this._toast?.setInput('failed', this._failed);
    }
}
