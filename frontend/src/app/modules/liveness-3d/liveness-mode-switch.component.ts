import { ChangeDetectionStrategy, Component, computed, inject, model } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';
import { normalizeToSupportedLang } from 'app/core/transloco/initial-language.util';
import type { SupportedAppLang } from 'app/core/transloco/initial-language.util';
import type { LivenessMode } from './core/liveness-3d.engine';
import { LIVENESS_3D_I18N } from './liveness-3d.i18n';

const MODE_STORAGE_KEY = 'verifik.livenessCaptureMode';

/** 3D unless the person picked 2D on this device before. */
export function readStoredLivenessMode(): LivenessMode {
    try {
        return localStorage.getItem(MODE_STORAGE_KEY) === '2d' ? '2d' : '3d';
    } catch {
        return '3d';
    }
}

/** The 3D / 2D choice for a face capture. The choice is remembered on this device. */
@Component({
    selector: 'app-liveness-mode-switch',
    standalone: true,
    template: `
        <div class="switch" role="group" [attr.aria-label]="copy().modeLabel">
            @for (option of modes; track option) {
                <button
                    type="button"
                    [attr.aria-pressed]="mode() === option"
                    [attr.title]="option === '3d' ? copy().mode3dHint : copy().mode2dHint"
                    (click)="pick(option)"
                >
                    {{ option === '3d' ? '3D' : '2D' }}
                </button>
            }
        </div>
    `,
    styles: `
        :host {
            --switch-track: #f5f5f4;
            --switch-thumb: #ffffff;
            --switch-text: #1c1917;
            --switch-muted: #57534e;
            --switch-focus: #2642ff;
            display: inline-flex;
        }

        :host-context(.dark) {
            --switch-track: #292524;
            --switch-thumb: #1c1917;
            --switch-text: #fafaf9;
            --switch-muted: #a8a29e;
            --switch-focus: #6b80ff;
        }

        .switch {
            display: inline-flex;
            gap: 2px;
            padding: 3px;
            border-radius: 999px;
            background: var(--switch-track);
        }

        button {
            min-width: 44px;
            min-height: 30px;
            padding: 0 12px;
            border-radius: 999px;
            color: var(--switch-muted);
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.02em;
            transition:
                background 160ms ease,
                color 160ms ease;
        }

        button[aria-pressed='true'] {
            background: var(--switch-thumb);
            box-shadow: 0 1px 3px rgb(28 25 23 / 0.16);
            color: var(--switch-text);
        }

        button:focus-visible {
            outline: 2px solid var(--switch-focus);
            outline-offset: 2px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LivenessModeSwitchComponent {
    readonly mode = model<LivenessMode>(readStoredLivenessMode());
    readonly modes: readonly LivenessMode[] = ['3d', '2d'];

    private readonly _transloco = inject(TranslocoService);
    private readonly _lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    readonly copy = computed(
        () => LIVENESS_3D_I18N[(normalizeToSupportedLang(this._lang()) ?? 'en') as SupportedAppLang]
    );

    pick(mode: LivenessMode): void {
        if (mode === this.mode()) return;
        this.mode.set(mode);
        try {
            localStorage.setItem(MODE_STORAGE_KEY, mode);
        } catch {
            // Private browsing: the choice lasts for this visit only.
        }
    }
}
