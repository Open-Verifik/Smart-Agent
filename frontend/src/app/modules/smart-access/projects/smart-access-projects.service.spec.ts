// @vitest-environment jsdom
import '@angular/compiler';
import { HttpClient } from '@angular/common/http';
import { Injector, runInInjectionContext } from '@angular/core';
import { StaffPermissionService } from 'app/core/permissions';
import { firstValueFrom, of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SmartAccessProjectsService } from './smart-access-projects.service';

describe('SmartAccessProjectsService.getProject', () => {
    const http = { get: vi.fn() };
    let service: SmartAccessProjectsService;

    beforeEach(() => {
        http.get.mockReset();
        const injector = Injector.create({
            providers: [
                { provide: HttpClient, useValue: http },
                { provide: StaffPermissionService, useValue: {} },
            ],
        });
        service = runInInjectionContext(injector, () => new SmartAccessProjectsService());
    });

    it('returns the project', async () => {
        http.get.mockReturnValue(of({ data: { _id: 'p1', name: 'Member portal' } }));
        expect((await firstValueFrom(service.getProject('p1')))?.name).toBe('Member portal');
    });

    it.each([{ data: {} }, { data: null }, {}, null])('treats %j as a project that is not there', async (answer) => {
        http.get.mockReturnValue(of(answer));
        expect(await firstValueFrom(service.getProject('p1'))).toBeNull();
    });

    it('passes on a failed request', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
        http.get.mockReturnValue(throwError(() => new Error('offline')));
        await expect(firstValueFrom(service.getProject('p1'))).rejects.toThrow('offline');
    });
});
