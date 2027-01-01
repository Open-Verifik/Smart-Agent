import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { SmartBusinessService } from '../../smart-business.service';
import { BusinessProjectRecordsComponent } from './business-project-records.component';

describe('BusinessProjectRecordsComponent', () => {
    it('says that the companies did not load, and shows them after trying again', () => {
        const getCompanyRecords = vi.fn().mockReturnValue(throwError(() => new Error('down')));
        const injector = Injector.create({
            providers: [
                { provide: ActivatedRoute, useValue: { params: of({ projectId: 'p1' }) } },
                { provide: Router, useValue: { navigate: vi.fn() } },
                { provide: SmartBusinessService, useValue: { getCompanyRecords } },
            ],
        });
        const component = runInInjectionContext(injector, () => new BusinessProjectRecordsComponent());

        component.ngOnInit();
        expect(component.failed()).toBe(true);
        expect(component.loading()).toBe(false);
        expect(component.records()).toEqual([]);

        getCompanyRecords.mockReturnValue(of([{ _id: 'real_1' }]));
        component.loadRecords();
        expect(component.failed()).toBe(false);
        expect(component.records()).toHaveLength(1);
    });
});
