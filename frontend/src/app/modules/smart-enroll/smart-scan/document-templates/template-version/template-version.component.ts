import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    Injector,
    signal,
    viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { forkJoin, map, of, switchMap, type Observable } from 'rxjs';
import { SmartScanService } from '../../smart-scan.service';
import type { DocumentType, PromptTemplate } from '../../smart-scan.types';
import { CopyCodeComponent } from '../template-catalog/copy-code.component';
import { DocumentSampleComponent } from '../template-catalog/document-sample.component';
import { samplePicture } from '../../document-samples.util';
import { drawingOf, nameOnDocument } from '../template-catalog/template-catalog.util';
import { TemplateWordsService } from '../template-catalog/template-words.service';
import {
    answerName,
    fieldsToSave,
    versionFields,
    type VersionField,
} from './template-version.util';

const LIST = '/smart-enroll/document-templates';
const SAVED_MS = 3000;

type Side = 'front' | 'back';
type Problem = '' | 'nameNeeded' | 'fieldNeeded' | 'saveFailed';

/** One page to choose what is read on an ID. It saves the team's version and leaves Verifik's as it is. */
@Component({
    selector: 'template-version',
    standalone: true,
    imports: [CopyCodeComponent, DocumentSampleComponent, PageHeadComponent, TranslocoPipe],
    templateUrl: './template-version.component.html',
    styleUrls: [
        '../../../../../core/screen-design/admin-look.scss',
        './template-version.component.scss',
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block w-full min-h-screen bg-stone-50 dark:bg-gray-950' },
})
export class TemplateVersionComponent {
    private readonly _scans = inject(SmartScanService);
    private readonly _router = inject(Router);
    private readonly _route = inject(ActivatedRoute);
    private readonly _notes = inject(MatSnackBar);
    private readonly _injector = inject(Injector);
    private readonly _destroyRef = inject(DestroyRef);
    readonly words = inject(TemplateWordsService);

    readonly loading = signal(true);
    readonly failed = signal(false);
    readonly saving = signal(false);
    readonly problem = signal<Problem>('');

    /** The document on the page: the team's version, or Verifik's while there is no version yet. */
    readonly document = signal<DocumentType | null>(null);
    /** Verifik's document with the same code, when there is one. */
    readonly verifik = signal<DocumentType | null>(null);
    private readonly _template = signal<PromptTemplate | null>(null);
    readonly isOwn = computed(() => !!this.document()?.client);

    readonly name = signal('');
    readonly rows = signal<VersionField[]>([]);
    readonly bothSides = signal(false);
    readonly images = signal<Record<Side, string>>({ front: '', back: '' });

    readonly adding = signal(false);
    readonly newName = signal('');
    readonly newSide = signal<Side>('front');
    readonly open = signal<'' | 'pictures' | 'developers'>('');

    readonly sides: readonly Side[] = ['front', 'back'];
    readonly groups = computed(() => {
        const rows = this.rows().map((row, index) => ({ ...row, index }));
        if (!this.bothSides()) return [{ side: null, rows }];
        return this.sides.map((side, page) => ({
            side,
            rows: rows.filter((row) => (row.field.page === 1 ? 1 : 0) === page),
        }));
    });
    readonly on = computed(() => this.rows().filter((row) => row.on));
    readonly labels = computed(() => [
        ...new Set(this.on().map((row) => this.words.field(row.field))),
    ]);
    /** The scan asks for the back, and nothing on it is read. */
    readonly backUnused = computed(
        () =>
            this.bothSides() && !!this.on().length && !this.on().some((row) => row.field.page === 1)
    );
    readonly drawing = computed(() => {
        const document = this.document();
        return document ? drawingOf(document) : 'id';
    });
    readonly pictures = computed(() => {
        const code = this.document()?.code ?? '';
        const { front, back } = this.images();
        const verifik = this.verifik();
        const shown = (side: 'front' | 'back', url: string, verifikUrl?: string): string => {
            const type = { code, client: url === verifikUrl ? null : 'own' };
            return samplePicture({ ...type, [`${side}Image`]: url }, side) ?? '';
        };
        return {
            front: shown('front', front, verifik?.frontImage),
            back: this.bothSides() ? shown('back', back, verifik?.backImage) : '',
        };
    });
    readonly picturesText = computed(() => {
        const { front, back } = this.images();
        if (!front && !back) return 'none';
        const verifik = this.verifik();
        const same =
            (front || '') === (verifik?.frontImage || '') &&
            (back || '') === (verifik?.backImage || '');
        return same ? 'verifik' : 'yours';
    });
    readonly registry = computed(() => {
        const feature = this.document()?.appFeature;
        if (!this.isOwn() || !feature) return '';
        return typeof feature === 'string'
            ? this.words.say('edit.registry.some')
            : feature.name || feature.code || '';
    });

    private readonly _nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');
    private readonly _newInput = viewChild<ElementRef<HTMLInputElement>>('newInput');
    private readonly _addButton = viewChild<ElementRef<HTMLButtonElement>>('addButton');

    readonly onDocument = nameOnDocument;

    constructor() {
        this.load();
    }

    load(): void {
        this.loading.set(true);
        this.failed.set(false);
        const id = this._route.snapshot.paramMap.get('id');
        const fork = this._route.snapshot.queryParamMap.get('fork');
        this._scans
            .getDocumentType(id ?? fork ?? '')
            .pipe(
                switchMap(({ data }) => {
                    if (!data) throw new Error('not found');
                    return forkJoin({
                        document: of(data),
                        template: this._scans.getTemplateOf(data._id, data.name),
                        others: this._scans
                            .getDocumentTemplatesCatalog({
                                target: 'personal',
                                country: data.country,
                            })
                            .pipe(map((rows) => rows.filter((row) => row.code === data.code))),
                    });
                }),
                takeUntilDestroyed(this._destroyRef)
            )
            .subscribe({
                next: ({ document, template, others }) => {
                    const own = document.client ? document : others.find((row) => row.client);
                    // One version for each ID: an address for Verifik's opens the team's when it exists.
                    if (own && own._id !== id) {
                        this._router.navigate([LIST, own._id], { replaceUrl: true });
                        return;
                    }
                    if (!own && !fork) {
                        this._router.navigate([LIST, 'new'], {
                            queryParams: { fork: document._id },
                            replaceUrl: true,
                        });
                        return;
                    }
                    this._show(
                        document,
                        template,
                        own ? (others.find((row) => !row.client) ?? null) : document
                    );
                },
                error: () => {
                    this.loading.set(false);
                    this.failed.set(true);
                },
            });
    }

    private _show(
        document: DocumentType,
        template: PromptTemplate | null,
        verifik: DocumentType | null
    ): void {
        const fields = template?.fields?.length ? template.fields : (document.fields ?? []);
        const own = !!document.client && !!verifik;
        this.document.set(document);
        this.verifik.set(verifik);
        this._template.set(template);
        this.name.set(document.name);
        this.rows.set(
            own ? versionFields(verifik.fields ?? [], fields) : versionFields(fields, null)
        );
        this.bothSides.set(template?.requiresBackSide ?? !!document.backImage);
        this.images.set({ front: document.frontImage ?? '', back: document.backImage ?? '' });
        this.loading.set(false);
    }

    toggle(index: number): void {
        this.rows.update((rows) =>
            rows.map((row, at) => (at === index ? { ...row, on: !row.on } : row))
        );
        if (this.problem() === 'fieldNeeded') this.problem.set('');
    }

    rename(name: string): void {
        this.name.set(name);
        if (this.problem() === 'nameNeeded') this.problem.set('');
    }

    startAdding(): void {
        this.adding.set(true);
        this.newName.set('');
        this.newSide.set('front');
        this._focus(() => this._newInput());
    }

    stopAdding(): void {
        this.adding.set(false);
        this._focus(() => this._addButton());
    }

    addField(): void {
        const name = this.newName().trim();
        if (!name) {
            this._newInput()?.nativeElement.focus();
            return;
        }
        const mapKey = answerName(
            name,
            this.rows().map((row) => row.field.mapKey)
        );
        const page = this.bothSides() && this.newSide() === 'back' ? 1 : 0;
        this.rows.update((rows) => [
            ...rows,
            { field: { name, mapKey, type: 'string', page }, on: true, added: true },
        ]);
        if (this.problem() === 'fieldNeeded') this.problem.set('');
        this.stopAdding();
    }

    toggleOpen(part: 'pictures' | 'developers'): void {
        this.open.update((open) => (open === part ? '' : part));
    }

    pickPicture(event: Event, side: Side): void {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        input.value = '';
        if (!file?.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string')
                this.images.update((images) => ({ ...images, [side]: reader.result as string }));
        };
        reader.readAsDataURL(file);
    }

    back(): void {
        this._router.navigate([LIST], { queryParams: this._place(this.document()) });
    }

    save(then: 'list' | 'registry' = 'list'): void {
        if (this.saving()) return;
        if (!this.name().trim()) {
            this.problem.set('nameNeeded');
            this._nameInput()?.nativeElement.focus();
            return;
        }
        if (!this.on().length) {
            this.problem.set('fieldNeeded');
            return;
        }
        this.problem.set('');
        this.saving.set(true);
        this._store()
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: (saved) => {
                    if (then === 'registry') {
                        this._router.navigate([LIST, saved._id], {
                            queryParams: { step: 'smartCheck' },
                        });
                        return;
                    }
                    this._notes.open(this.words.say('edit.saved'), undefined, {
                        duration: SAVED_MS,
                    });
                    this._router.navigate([LIST], { queryParams: this._place(saved) });
                },
                error: () => {
                    this.saving.set(false);
                    this.problem.set('saveFailed');
                },
            });
    }

    /** The version keeps the code of the ID, so the team's scans and sign-ups of that ID use it. */
    private _store(): Observable<DocumentType> {
        const document = this.document()!;
        const { front, back } = this.images();
        const name = this.name().trim();
        const fields = fieldsToSave(this.rows(), this.bothSides());
        const body = {
            name,
            code: document.code,
            category: document.category,
            country: document.country,
            fields,
            frontImage: front,
            backImage: this.bothSides() ? back : '',
        };
        if (!this.isOwn()) {
            return this._scans
                .createDocumentType({
                    ...body,
                    version: document.version || undefined,
                    requiresBackSide: this.bothSides(),
                })
                .pipe(map(({ data }) => data));
        }
        const template = this._template();
        return this._scans
            .updateDocumentType(document._id, { ...body, version: document.version || null })
            .pipe(
                switchMap(({ data }) => {
                    const saved = data ?? document;
                    if (!template) return of(saved);
                    return this._scans
                        .updatePromptTemplate(template._id, {
                            active: true,
                            country: document.country,
                            description: name,
                            documentCategory: document.category,
                            fields,
                            format: 'json',
                            name,
                            requiresBackSide: this.bothSides(),
                        })
                        .pipe(map(() => saved));
                })
            );
    }

    private _place(document: DocumentType | null): Record<string, string> {
        return document ? { country: document.country, document: document._id } : {};
    }

    private _focus(element: () => ElementRef<HTMLElement> | undefined): void {
        afterNextRender(() => element()?.nativeElement.focus(), { injector: this._injector });
    }
}
