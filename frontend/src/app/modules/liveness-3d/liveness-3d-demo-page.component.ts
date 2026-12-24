import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Liveness3dComponent } from './liveness-3d.component';

/** Unlisted page for showing the 3D liveness check. Nothing in the product links here yet. */
@Component({
    selector: 'app-liveness-3d-demo-page',
    standalone: true,
    imports: [Liveness3dComponent],
    template: `
        <main
            class="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-white dark:bg-stone-900 sm:bg-stone-50 sm:p-8 sm:dark:bg-stone-950"
        >
            <img
                class="mt-6 h-7 w-auto dark:hidden sm:mt-0"
                src="/images/logo/logo_verifik_brand.svg"
                alt="Verifik"
            />
            <img
                class="mt-6 hidden h-7 w-auto dark:block sm:mt-0"
                src="/images/logo/logo_verifik_brand_on_dark.svg"
                alt="Verifik"
            />
            <app-liveness-3d />
        </main>
    `,
    host: { class: 'block w-full' },
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Liveness3dDemoPageComponent {
    constructor() {
        const meta = inject(Meta);
        const tag = meta.addTag({ name: 'robots', content: 'noindex, nofollow' }, true);
        inject(DestroyRef).onDestroy(() => tag?.remove());
    }
}
