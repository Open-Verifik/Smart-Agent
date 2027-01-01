import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { SessionService } from 'app/core/services/session.service';

@Component({
    selector: 'app-settings-business-account-empty-state',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, TranslocoModule],
    templateUrl: './settings-business-account-empty-state.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsBusinessAccountEmptyStateComponent {
    @Input({ required: true }) hintKey!: string;

    private readonly _session = inject(SessionService);

    openSignIn(): void {
        this._session.openSignIn();
    }
}
