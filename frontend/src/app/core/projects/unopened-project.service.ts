import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { PROJECT_NOT_IN_ACCOUNT_KEY } from './openable-project.util';

/** For pages that would otherwise look like a project with nothing in it yet. */
@Injectable({ providedIn: 'root' })
export class UnopenedProjectService {
    private _router = inject(Router);
    private _snack = inject(MatSnackBar);
    private _transloco = inject(TranslocoService);

    /** Says why the project can't be opened and goes back to the product's list. */
    leave(listPath: string): void {
        this._snack.open(
            this._transloco.translate(PROJECT_NOT_IN_ACCOUNT_KEY),
            this._transloco.translate('close'),
            { duration: 8000 }
        );
        void this._router.navigate([listPath]);
    }
}
