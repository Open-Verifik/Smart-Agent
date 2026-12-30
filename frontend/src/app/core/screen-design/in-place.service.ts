import { afterNextRender, inject, Injectable, Injector } from '@angular/core';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';

type Target = () => HTMLElement | null | undefined;

/**
 * For a list with a panel next to it, where the address names what the panel shows.
 * The router goes to the top of the page after every navigation, which loses the place in the list.
 */
@Injectable({ providedIn: 'root' })
export class InPlaceService {
    private readonly _router = inject(Router);
    private readonly _injector = inject(Injector);

    /** Changes the address and stays where the page is, or goes to `target` if it is on the page. */
    async go(
        route: ActivatedRoute,
        queryParams: Record<string, string | null>,
        target?: Target
    ): Promise<void> {
        const top = window.scrollY;
        const scrolled = firstValueFrom(
            this._router.events.pipe(filter((event) => event instanceof Scroll)),
            { defaultValue: null }
        );
        const went = await this._router.navigate([], {
            relativeTo: route,
            queryParams,
            queryParamsHandling: 'merge',
        });
        if (went === false) return;
        if (went) await scrolled;
        this._show(target, () => window.scrollTo({ top, behavior: 'instant' }));
    }

    private _show(target: Target | undefined, stay: () => void): void {
        afterNextRender(
            () => {
                const element = target?.();
                if (!element?.offsetParent) return stay();
                element.focus({ preventScroll: true });
                element.scrollIntoView({ block: 'center' });
            },
            { injector: this._injector }
        );
    }
}
