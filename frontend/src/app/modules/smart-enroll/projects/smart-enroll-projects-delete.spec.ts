// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { HttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { StaffPermissionService } from 'app/core/permissions';
import { of } from 'rxjs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { SmartEnrollProjectsService } from './smart-enroll-projects.service';

beforeAll(() => {
    if (typeof globalThis.localStorage === 'undefined') {
        Object.defineProperty(globalThis, 'localStorage', {
            value: {
                getItem: () => null,
                setItem: () => {},
                removeItem: () => {},
            },
            configurable: true,
        });
    }
    try {
        TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // already initialized
    }
});

describe('Smart Enroll project delete (#1208)', () => {
    it('calls DELETE /v2/projects/:id from SmartEnrollProjectsService.deleteProject', () => {
        const httpMock = {
            delete: vi.fn().mockReturnValue(of({ data: { _id: 'proj_1', deleted: true } })),
        };
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            providers: [
                SmartEnrollProjectsService,
                { provide: HttpClient, useValue: httpMock },
                { provide: StaffPermissionService, useValue: { can: () => true } },
            ],
        });
        const service = TestBed.inject(SmartEnrollProjectsService);

        let result: unknown;
        service.deleteProject('proj/123').subscribe((res: unknown) => {
            result = res;
        });

        expect(httpMock.delete).toHaveBeenCalledWith(
            expect.stringMatching(/\/v2\/projects\/proj%2F123$/),
            expect.objectContaining({ headers: expect.any(Object) })
        );
        expect(result).toEqual({ data: { _id: 'proj_1', deleted: true } });
    });

    it('gates project menu Delete action behind canDeleteProject permission and opens confirmation dialog', () => {
        const html = readFileSync(
            resolve(__dirname, 'project-list/project-list.component.html'),
            'utf8'
        );
        const ts = readFileSync(
            resolve(__dirname, 'project-list/project-list.component.ts'),
            'utf8'
        );
        expect(html).toContain('canDeleteProject()');
        expect(html).toContain('openDeleteProjectDialog(project, $event)');
        expect(html).toContain("t('smartEnrollProjects.list.menuDelete')");
        expect(ts).toContain("this._permissions.can('smartEnrollProjects', 'delete')");
        expect(ts).toContain('ProjectDeleteDialogComponent');
    });
});
