import '@angular/compiler';
import { Injector, runInInjectionContext, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { describe, expect, it, vi } from 'vitest';
import { AccountEnvironmentService } from '../../../core/account/account-environment.service';
import { StaffPermissionService } from '../../../core/permissions';
import { AccountModeDialogComponent } from './account-mode-dialog.component';

const setup = ({ production = true, disabled = false, allowed = true } = {}) => {
    const close = vi.fn();
    const injector = Injector.create({
        providers: [
            {
                provide: AccountEnvironmentService,
                useValue: {
                    productionModeOn: signal(production),
                    productionToggleDisabled: signal(disabled),
                },
            },
            { provide: StaffPermissionService, useValue: { can: () => allowed } },
            { provide: MatDialogRef, useValue: { close } },
        ],
    });
    const dialog = runInInjectionContext(injector, () => new AccountModeDialogComponent());

    return { dialog, close };
};

describe('account mode dialog', () => {
    it('opens on the current mode and offers a switch only after another one is picked', () => {
        const { dialog } = setup({ production: false });

        expect(dialog.selected()).toBe('sandbox');
        expect(dialog.changed()).toBe(false);

        dialog.selected.set('production');
        expect(dialog.changed()).toBe(true);
    });

    it('closes without a mode when the person cancels', () => {
        const { dialog, close } = setup();

        dialog.selected.set('sandbox');
        dialog.close();
        expect(close).toHaveBeenCalledWith(undefined);
    });

    it('blocks the other mode, and says why, when the account or the role may not switch', () => {
        const unverified = setup({ production: false, disabled: true }).dialog;
        expect(unverified.isDisabled('production')).toBe(true);
        expect(unverified.isDisabled('sandbox')).toBe(false);
        expect(unverified.blockedReason()).toBe('accountEnv.toggle.tooltipDisabled');

        expect(setup({ allowed: false }).dialog.blockedReason()).toBe('accountEnv.mode.locked');
        expect(setup().dialog.blockedReason()).toBe('');
    });
});
