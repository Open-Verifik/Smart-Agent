// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { Injectable, NO_ERRORS_SCHEMA, ɵresolveComponentResources } from '@angular/core';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { MatIconRegistry } from '@angular/material/icon';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { AuthRequiredGateService } from 'app/core/services/auth-required-gate.service';
import { StaffPermissionService, TeamFilterSelectComponent } from 'app/core/permissions';
import { VerifikDocsLinkComponent } from 'app/shared/components/docs-link/verifik-docs-link.component';
import { UnifiedCreditChipComponent } from '../../../smart-enroll/projects/unified-credit-chip.component';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import type { AccessProject } from '../smart-access-projects.types';
import { AccessProjectListComponent } from './access-project-list.component';
import template from './access-project-list.component.html?raw';

@Injectable()
class MockTranslocoLoader implements TranslocoLoader {
    getTranslation() {
        return of({});
    }
}

const MOCK_PROJECTS: AccessProject[] = [
    {
        _id: 'proj_alpha_111122223333',
        name: 'Alpha Sign-In',
        updatedAt: '2026-04-10T12:00:00.000Z',
        team: { _id: 'team_1', name: 'Core Platform', color: '#18181b' } as any,
        projectFlows: [{ _id: 'flow_1', type: 'login', version: 3, status: 'active' }],
        projectMembers: [{ _id: 'mem_1', staff: { _id: 's1', name: 'Ada Lovelace' } } as any],
    },
    {
        _id: 'proj_beta_444455556666',
        name: 'Beta Portal',
        updatedAt: '2026-04-12T12:00:00.000Z',
        team: { _id: 'team_2', name: 'Growth Ops', color: '#10b981' } as any,
        projectFlows: [{ _id: 'flow_2', type: 'login', version: 3, status: 'draft' }],
        projectMembers: [],
    },
];

beforeAll(async () => {
    try {
        getTestBed().initTestEnvironment(
            BrowserDynamicTestingModule,
            platformBrowserDynamicTesting()
        );
    } catch {
        // Environment already initialized
    }

    await ɵresolveComponentResources(async (url) => {
        if (url.includes('.html')) return template;
        if (url.includes('.scss')) return '';
        return '';
    });
});

describe('AccessProjectListComponent', () => {
    let component: AccessProjectListComponent;
    let fixture: ComponentFixture<AccessProjectListComponent>;
    let listProjectsSpy: ReturnType<typeof vi.fn>;

    beforeEach(async () => {
        TestBed.resetTestingModule();
        listProjectsSpy = vi.fn().mockReturnValue(of(MOCK_PROJECTS));

        await TestBed.configureTestingModule({
            imports: [AccessProjectListComponent, NoopAnimationsModule],
            providers: [
                provideRouter([]),
                provideTransloco({
                    config: {
                        availableLangs: ['en'],
                        defaultLang: 'en',
                        fallbackLang: 'en',
                    },
                    loader: MockTranslocoLoader,
                }),
                {
                    provide: SmartAccessProjectsService,
                    useValue: {
                        parseStoredUser: () => ({ staff: true }),
                        listProjects: listProjectsSpy,
                        getActiveSmartAccessPlans: () => of({ data: [] }),
                        getClientSettings: () => of({ data: undefined }),
                        updateProjectFlow: vi.fn().mockReturnValue(of({ data: { status: 'active' } })),
                    },
                },
                {
                    provide: AuthRequiredGateService,
                    useValue: {
                        runWithAuthOrDialog: ({ onAuthenticated }: { onAuthenticated: () => void }) =>
                            onAuthenticated(),
                    },
                },
                {
                    provide: StaffPermissionService,
                    useValue: {
                        can: () => true,
                    },
                },
                {
                    provide: MatIconRegistry,
                    useValue: {
                        getNamedSvgIcon: () =>
                            of(document.createElementNS('http://www.w3.org/2000/svg', 'svg')),
                        getDefaultFontSetClass: () => ['material-icons'],
                    },
                },
            ],
        })
            .overrideComponent(AccessProjectListComponent, {
                remove: {
                    imports: [
                        TeamFilterSelectComponent,
                        UnifiedCreditChipComponent,
                        VerifikDocsLinkComponent,
                    ],
                },
                add: {
                    schemas: [NO_ERRORS_SCHEMA],
                },
            })
            .overrideTemplate(AccessProjectListComponent, template)
            .compileComponents();

        fixture = TestBed.createComponent(AccessProjectListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('computes statusCounts from loaded projects', () => {
        expect(component.statusCounts()).toEqual({ total: 2, active: 1, draft: 1 });
    });

    it('filters projects by statusFilter and searchQuery across name, ID, and team', () => {
        component.setStatusFilter('active');
        expect(component.filteredProjects().map((p) => p._id)).toEqual(['proj_alpha_111122223333']);

        component.setStatusFilter('draft');
        expect(component.filteredProjects().map((p) => p._id)).toEqual(['proj_beta_444455556666']);

        component.setStatusFilter('all');
        component.searchQuery.set('growth ops');
        expect(component.filteredProjects().map((p) => p._id)).toEqual(['proj_beta_444455556666']);

        component.searchQuery.set('11112222');
        expect(component.filteredProjects().map((p) => p._id)).toEqual(['proj_alpha_111122223333']);

        component.searchQuery.set('beta portal');
        expect(component.filteredProjects().map((p) => p._id)).toEqual(['proj_beta_444455556666']);
    });

    it('tracks hasActiveFilters and resets all filters in clearFilters()', () => {
        expect(component.hasActiveFilters()).toBe(false);

        component.searchQuery.set('alpha');
        component.setStatusFilter('active');
        expect(component.hasActiveFilters()).toBe(true);

        component.clearFilters();
        expect(component.searchQuery()).toBe('');
        expect(component.statusFilter()).toBe('all');
        expect(component.hasActiveFilters()).toBe(false);
    });

    it('switches cleanly between cards and table view modes in the DOM', () => {
        expect(component.viewMode()).toBe('cards');
        expect(fixture.nativeElement.querySelectorAll('article.project-card').length).toBe(2);
        expect(fixture.nativeElement.querySelector('table.projects-table')).toBeNull();

        component.setViewMode('table');
        fixture.detectChanges();

        expect(component.viewMode()).toBe('table');
        expect(fixture.nativeElement.querySelectorAll('article.project-card').length).toBe(0);
        expect(fixture.nativeElement.querySelectorAll('table.projects-table tbody tr').length).toBe(2);
    });
});
