import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { DesignSwitchComponent } from 'app/core/screen-design/design-switch.component';
import { ScreenDesignService } from 'app/core/screen-design/screen-design.service';
import { DocumentTypeWizardComponent } from '../../document-type-wizard/document-type-wizard.component';
import { TemplateVersionComponent } from './template-version.component';

/**
 * A team's version of an ID: one page in the new design, the steps in today's.
 * New documents, company papers and the registry step only have the steps.
 */
@Component({
    selector: 'template-version-page',
    standalone: true,
    imports: [DesignSwitchComponent, DocumentTypeWizardComponent, TemplateVersionComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        @if (hasNewDesign() && screen.isNew()) {
            <template-version />
        } @else {
            @if (hasNewDesign() && screen.available) {
                <div class="switch"><design-switch /></div>
            }
            <document-type-wizard />
        }
    `,
    styles: `
        :host {
            display: block;
            width: 100%;
        }

        .switch {
            display: flex;
            justify-content: flex-end;
            padding: 12px 20px;
        }
    `,
})
export class TemplateVersionPageComponent {
    private readonly _route = inject(ActivatedRoute);
    private readonly _business = inject(Router).url.startsWith('/smart-business');
    readonly screen = inject(ScreenDesignService);

    private readonly _params = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });
    private readonly _query = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });

    readonly hasNewDesign = computed(() => {
        const step = this._query().get('step');
        const document = this._params().get('id') || this._query().get('fork');
        return !this._business && !!document && (!step || step === 'details');
    });
}
