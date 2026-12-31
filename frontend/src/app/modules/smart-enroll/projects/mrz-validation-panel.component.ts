import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { mrzOnlyOnBackOf, mrzRowsOf, mrzVerdictOf, type MrzValidation } from './mrz-validation.util';

const SEXES = new Set(['male', 'female']);

@Component({
    selector: 'mrz-validation-panel',
    imports: [TranslocoModule],
    templateUrl: './mrz-validation-panel.component.html',
    styleUrl: './mrz-validation-panel.component.scss',
})
export class MrzValidationPanelComponent {
    private readonly _transloco = inject(TranslocoService);

    readonly validation = input.required<MrzValidation>();
    /** The page around it already has the title and the verdict. */
    readonly bare = input(false);

    private readonly _lang = toSignal(this._transloco.langChanges$, { initialValue: this._transloco.getActiveLang() });
    readonly verdict = computed(() => mrzVerdictOf(this.validation()));
    readonly rows = computed(() => mrzRowsOf(this.validation(), this._lang()));
    readonly onlyOnBack = computed(() => mrzOnlyOnBackOf(this.validation(), this._lang()));

    /** A field the texts don't know is shown by its own name. */
    label(key: string): string {
        const path = `smartEnrollProjects.recordDetail.mrz.field.${key}`;
        const name = this._transloco.translate(path);
        return name === path ? key : name;
    }

    say(key: string, value: string): string {
        return key === 'sex' && SEXES.has(value)
            ? this._transloco.translate(`smartEnrollProjects.recordDetail.mrz.${value}`)
            : value;
    }
}
