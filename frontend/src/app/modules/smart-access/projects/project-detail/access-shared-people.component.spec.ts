// @vitest-environment jsdom
import '@angular/compiler';
import 'zone.js';
import 'zone.js/testing';
import { Injectable } from '@angular/core';
import { ComponentFixture, TestBed, getTestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { provideRouter } from '@angular/router';
import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { of, throwError } from 'rxjs';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { StaffPermissionService } from 'app/core/permissions';
import en from '../../../../../../public/i18n/patches/smart-access-people-en.json';
import es from '../../../../../../public/i18n/patches/smart-access-people-es.json';
import fr from '../../../../../../public/i18n/patches/smart-access-people-fr.json';
import ja from '../../../../../../public/i18n/patches/smart-access-people-ja.json';
import ko from '../../../../../../public/i18n/patches/smart-access-people-ko.json';
import pt from '../../../../../../public/i18n/patches/smart-access-people-pt.json';
import zh from '../../../../../../public/i18n/patches/smart-access-people-zh.json';
import { AccessPeopleChoiceComponent } from '../setup/access-people-choice.component';
import { SmartAccessProjectsService } from '../smart-access-projects.service';
import { AccessSharedPeopleComponent } from './access-shared-people.component';

@Injectable()
class EnglishLoader implements TranslocoLoader {
    getTranslation() {
        return of(en);
    }
}

beforeAll(() => {
    try {
        getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    } catch {
        // Environment already initialized
    }
});

const flat = (value: object, prefix = ''): [string, string][] =>
    Object.entries(value).flatMap(([key, nested]) =>
        typeof nested === 'object' ? flat(nested, `${prefix}${key}.`) : [[`${prefix}${key}`, nested] as [string, string]]
    );

const LIST = {
    _id: 'd1',
    name: 'Customers',
    projects: [{ _id: 'p1', name: 'Store' }, { _id: 'p2', name: 'Support' }],
    projectCount: 3,
    peopleCount: 12,
};

const service = {
    listDirectories: vi.fn(),
    createDirectory: vi.fn(),
    deleteDirectory: vi.fn(),
    previewDirectoryAdd: vi.fn(),
    addToDirectory: vi.fn(),
    previewDirectoryRemove: vi.fn(),
    removeFromDirectory: vi.fn(),
};
let mayUpdate = true;

const setUp = async (component: typeof AccessSharedPeopleComponent | typeof AccessPeopleChoiceComponent) => {
    await TestBed.configureTestingModule({
        imports: [component, NoopAnimationsModule],
        providers: [
            provideRouter([]),
            provideTransloco({ config: { availableLangs: ['en'], defaultLang: 'en' }, loader: EnglishLoader }),
            { provide: SmartAccessProjectsService, useValue: service },
            { provide: StaffPermissionService, useValue: { can: () => mayUpdate } },
        ],
    }).compileComponents();
};

beforeEach(() => {
    mayUpdate = true;
    for (const call of Object.values(service)) call.mockReset().mockReturnValue(of({}));
});

describe('AccessSharedPeopleComponent', () => {
    let fixture: ComponentFixture<AccessSharedPeopleComponent>;
    const page = () => fixture.nativeElement as HTMLElement;
    const click = (id: string) => {
        page().querySelector<HTMLButtonElement>(`[data-testid="${id}"]`)!.click();
        fixture.detectChanges();
    };
    const show = async (own: unknown[], all: unknown[] = []) => {
        service.listDirectories.mockImplementation((project?: string) => of(project ? own : all));
        await setUp(AccessSharedPeopleComponent);
        fixture = TestBed.createComponent(AccessSharedPeopleComponent);
        fixture.componentRef.setInput('projectId', 'p1');
        fixture.detectChanges();
    };

    it('starts a shared list from a project that has its own', async () => {
        await show([]);
        expect(page().textContent).toContain('This project has its own list of people.');

        click('open');
        expect(page().querySelector<HTMLButtonElement>('[data-testid="confirm"]')!.disabled).toBe(true);
        fixture.componentInstance.name.set(' Customers ');
        fixture.detectChanges();
        click('confirm');

        expect(service.createDirectory).toHaveBeenCalledWith('Customers', 'p1');
        expect(page().querySelector('[role="status"]')!.textContent).toContain('now uses the shared list');
    });

    it('does not let a project join while someone is in both lists, and says who', async () => {
        service.previewDirectoryAdd.mockReturnValue(of({ canAdd: false, peopleCount: 4, matchCount: 1, matches: [{ _id: 'u', email: 'ana@example.com' }] }));
        await show([], [LIST]);
        click('open');

        expect(service.previewDirectoryAdd).toHaveBeenCalledWith('d1', 'p1');
        expect(page().textContent).toContain('ana@example.com');
        expect(page().querySelector<HTMLButtonElement>('[data-testid="confirm"]')!.disabled).toBe(true);
    });

    it('joins a list after the check, and explains a refusal', async () => {
        service.previewDirectoryAdd.mockReturnValue(of({ canAdd: true, peopleCount: 4, matchCount: 0, matches: [] }));
        service.addToDirectory.mockReturnValue(throwError(() => ({ error: { message: 'directory_busy' } })));
        await show([], [LIST]);
        click('open');
        expect(page().textContent).toContain('People who join the list: 4');
        click('confirm');

        expect(service.addToDirectory).toHaveBeenCalledWith('d1', 'p1');
        expect(page().querySelector('[role="alert"]')!.textContent).toContain('Another change to this list is running');
    });

    it('shows the projects that share the list, and what stopping does', async () => {
        service.previewDirectoryRemove.mockReturnValue(of({ returning: 5, returningButUsedElsewhere: 2, stayingButUsedHere: 0 }));
        await show([LIST]);
        const text = page().textContent!;
        for (const part of ['Shared list: Customers', 'People in the list: 12', 'Support', 'Projects you can’t open: 1']) expect(text).toContain(part);

        click('open');
        expect(page().textContent).toContain('People who leave with this project: 5');
        expect(page().textContent).not.toContain('signed up in another');
        click('confirm');
        expect(service.removeFromDirectory).toHaveBeenCalledWith('d1', 'p1');
        expect(service.deleteDirectory).not.toHaveBeenCalled();
    });

    it('deletes a list with its last project', async () => {
        service.previewDirectoryRemove.mockReturnValue(of({ returning: 5, returningButUsedElsewhere: 0, stayingButUsedHere: 0 }));
        await show([{ ...LIST, projects: [LIST.projects[0]], projectCount: 1 }]);
        click('open');
        click('confirm');
        expect(service.deleteDirectory).toHaveBeenCalledWith('d1');
    });

    it('offers no change to staff who can only look', async () => {
        mayUpdate = false;
        await show([LIST]);
        expect(page().querySelector('[data-testid="open"]')).toBeNull();
    });
});

describe('AccessPeopleChoiceComponent', () => {
    it('stays out of the way until the account has a shared list, then starts with the project’s own', async () => {
        service.listDirectories.mockReturnValue(of([]));
        await setUp(AccessPeopleChoiceComponent);
        const empty = TestBed.createComponent(AccessPeopleChoiceComponent);
        empty.detectChanges();
        expect(empty.nativeElement.querySelector('input')).toBeNull();

        service.listDirectories.mockReturnValue(of([LIST]));
        const fixture = TestBed.createComponent(AccessPeopleChoiceComponent);
        const picked: string[] = [];
        fixture.componentInstance.choice.subscribe((list) => picked.push(list));
        fixture.detectChanges();
        const radios = [...fixture.nativeElement.querySelectorAll('input')] as HTMLInputElement[];

        expect(radios.map((radio) => radio.checked)).toEqual([true, false]);
        expect(fixture.nativeElement.textContent).toContain('Shared with Store, Support');
        radios[1].dispatchEvent(new Event('change'));
        expect(picked).toEqual(['d1']);
    });
});

describe('texts', () => {
    it('are in every language, with the same blanks', () => {
        const blanks = (texts: object) => flat(texts).map(([key, text]) => [key, (text.match(/{{\w+}}/g) ?? []).sort().join()]);
        for (const texts of [es, fr, ja, ko, pt, zh]) expect(blanks(texts)).toEqual(blanks(en));
    });
});
