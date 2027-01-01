import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';

/**
 * Thin strip shown below the header when `sandboxMode === true`.
 * Persistent — no dismiss control by design.
 */
@Component({
    selector: 'sandbox-notice-strip',
    standalone: true,
    imports: [MatButtonModule, MatIconModule, TranslocoModule],
    template: `
        @if (env.showSandboxStrip()) {
            <div
                class="flex w-full items-center gap-2 border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 px-4 py-2 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45"
                role="status"
            >
                <mat-icon class="shrink-0 text-indigo-700 dark:text-indigo-300" style="font-size:16px;width:16px;height:16px">science</mat-icon>
                <span class="text-xs font-medium text-indigo-950 dark:text-indigo-100">
                    {{ 'accountEnv.sandboxStrip.text' | transloco }}
                </span>
                <button
                    mat-button
                    type="button"
                    class="!h-auto !min-h-0 !p-0 !text-xs !font-semibold !text-indigo-800 underline dark:!text-indigo-200"
                    (click)="env.openSandboxInfoModal()"
                >
                    {{ 'accountEnv.sandboxStrip.readMore' | transloco }}
                </button>
            </div>
        }
    `,
    styles: [
        `
            :host {
                display: contents;
            }
        `,
    ],
})
export class SandboxNoticeStripComponent {
    readonly env = inject(AccountEnvironmentService);
}
