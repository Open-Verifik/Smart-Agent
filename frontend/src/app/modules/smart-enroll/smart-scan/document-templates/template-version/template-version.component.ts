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
import { PERSONAL_SCAN_CATEGORIES, SmartScanService } from '../../smart-scan.service';
import { TEMPLATE_COUNTRIES } from '../../template-countries';
import type { DocumentType, PromptTemplate } from '../../smart-scan.types';
import { DocumentDrawingComponent } from '../template-catalog/document-drawing.component';
import { samplePicture } from '../../document-samples.util';
import {
    countryKey,
    drawingOf,
    nameOnDocument,
    sideOf,
} from '../template-catalog/template-catalog.util';
import { TemplateWordsService } from '../template-catalog/template-words.service';
import {
    fieldsToSave,
    newField,
    versionFields,
    withFound,
    type VersionField,
} from './template-version.util';

const LIST = '/smart-enroll/document-templates';
const SAVED_MS = 3000;
const CODE_TAKEN = 'code_already_exists';

type Side = 'front' | 'back';
type Problem =
    | ''
    | 'nameNeeded'
    | 'codeNeeded'
    | 'codeTaken'
    | 'fieldNeeded'
    | 'fieldIncomplete'
    | 'saveFailed';

const withCurrent = (options: readonly string[], current: string): string[] =>
    !current || options.includes(current) ? [...options] : [current, ...options];

/** One page to choose what is read on an ID. It saves the team's version and leaves Verifik's as it is. */
@Component({
    selector: 'template-version',
    standalone: true,
    imports: [DocumentDrawingComponent, PageHeadComponent, TranslocoPipe],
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
    readonly code = signal('');
    readonly country = signal('');
    readonly category = signal('');
    readonly edition = signal('');
    readonly rows = signal<VersionField[]>([]);
    readonly bothSides = signal(false);
    readonly images = signal<Record<Side, string>>({ front: '', back: '' });

    /** The side a field is being added to. */
    readonly adding = signal<Side | ''>('');
    readonly newName = signal('');
    /** The field whose name, type and side are open. */
    readonly editing = signal(-1);

    readonly reading = signal(false);
    readonly readResult = signal<{ found: number; added: number } | null>(null);
    readonly readFailed = signal(false);

    readonly types = ['string', 'number', 'date', 'boolean'] as const;
    readonly categories = computed(() => withCurrent(PERSONAL_SCAN_CATEGORIES, this.category()));
    readonly countries = computed(() =>
        withCurrent(TEMPLATE_COUNTRIES, countryKey(this.country())).map((key) => ({
            key,
            name: this.words.country(key),
        }))
    );

    readonly sides: readonly Side[] = ['front', 'back'];
    readonly groups = computed(() => {
        const rows = this.rows().map((row, index) => ({ ...row, index }));
        if (!this.bothSides()) return [{ side: 'front' as Side, rows }];
        return this.sides.map((side) => ({
            side,
            rows: rows.filter((row) => sideOf(row.field) === side),
        }));
    });
    readonly on = computed(() => this.rows().filter((row) => row.on));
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
            back: shown('back', back, verifik?.backImage),
        };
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

    readonly onDocument = nameOnDocument;
    readonly countryKeyOf = countryKey;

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
        this.code.set(document.code ?? '');
        this.country.set(document.country ?? '');
        this.category.set(document.category ?? '');
        this.edition.set(document.version ?? '');
        this.rows.set(
            own ? versionFields(verifik.fields ?? [], fields) : versionFields(fields, null)
        );
        this.bothSides.set(
            (template?.requiresBackSide ?? !!document.backImage) ||
                fields.some((field) => sideOf(field) === 'back')
        );
        // A version saved without a picture starts from Verifik's, which is the same document.
        this.images.set({
            front: document.frontImage || verifik?.frontImage || '',
            back: document.backImage || verifik?.backImage || '',
        });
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

    /** Letters without accents, digits and "_", as the server takes it. */
    recode(code: string): string {
        const clean = code.toUpperCase().replace(/[^A-Z0-9_]/g, '');
        this.code.set(clean);
        if (this.problem() === 'codeNeeded' || this.problem() === 'codeTaken') this.problem.set('');
        return clean;
    }

    edit(index: number): void {
        this.editing.update((open) => (open === index ? -1 : index));
    }

    change(index: number, part: Partial<VersionField['field']>): void {
        this.rows.update((rows) =>
            rows.map((row, at) =>
                at === index ? { ...row, field: { ...row.field, ...part } } : row
            )
        );
        if (this.problem() === 'fieldIncomplete') this.problem.set('');
    }

    /** Verifik's fields are turned off instead, so they can come back. */
    remove(index: number): void {
        this.rows.update((rows) => rows.filter((_, at) => at !== index));
        this.editing.set(-1);
    }

    startAdding(side: Side): void {
        this.adding.set(side);
        this.newName.set('');
        this._focus(() => this._newInput());
    }

    stopAdding(): void {
        this.adding.set('');
    }

    addField(): void {
        const name = this.newName().trim();
        if (!name) {
            this._newInput()?.nativeElement.focus();
            return;
        }
        const page = this.bothSides() && this.adding() === 'back' ? 1 : 0;
        this.rows.update((rows) => [...rows, newField(name, page, rows)]);
        if (this.problem() === 'fieldNeeded') this.problem.set('');
        this.stopAdding();
    }

    readonly canRead = computed(() => {
        const { front, back } = this.images();
        return !!front && (!this.bothSides() || !!back) && !this.reading() && !this.saving();
    });

    /** Looks for the fields on the pictures and adds the ones the version doesn't have. */
    readPictures(): void {
        if (!this.canRead()) return;
        const { front, back } = this.images();
        this.reading.set(true);
        this.readResult.set(null);
        this.readFailed.set(false);
        this._scans
            .identifyDocumentFields(front, this.bothSides() ? back : undefined)
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe({
                next: ({ data }) => {
                    const { rows, found, added } = withFound(
                        this.rows(),
                        Array.isArray(data) ? data : [],
                        this.bothSides()
                    );
                    this.rows.set(rows);
                    this.readResult.set({ found, added });
                    this.reading.set(false);
                },
                error: () => {
                    this.readFailed.set(true);
                    this.reading.set(false);
                },
            });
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
        if (!this.code().trim()) {
            this.problem.set('codeNeeded');
            return;
        }
        if (!this.on().length) {
            this.problem.set('fieldNeeded');
            return;
        }
        const incomplete = this.rows().findIndex(
            ({ on, field }) => on && !(field.name.trim() && field.mapKey.trim())
        );
        if (incomplete >= 0) {
            this.problem.set('fieldIncomplete');
            this.editing.set(incomplete);
            return;
        }
        this.problem.set('');
        this.saving.set(true);
        this._codeIsTaken()
            .pipe(
                switchMap((taken) => {
                    if (taken) throw new Error(CODE_TAKEN);
                    return this._store();
                }),
                takeUntilDestroyed(this._destroyRef)
            )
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
                error: (error) => {
                    const taken = [error?.message, error?.error?.message].includes(CODE_TAKEN);
                    this.saving.set(false);
                    this.problem.set(taken ? 'codeTaken' : 'saveFailed');
                },
            });
    }

    /** One document for each code. The server's answer doesn't always say that this is the reason. */
    private _codeIsTaken(): Observable<boolean> {
        const document = this.document()!;
        if (this.code() === document.code) return of(false);
        return this._scans
            .getDocumentTemplatesCatalog({ target: 'personal' })
            .pipe(
                map((rows) =>
                    rows.some(
                        (row) => row.client && row.code === this.code() && row._id !== document._id
                    )
                )
            );
    }

    /** With the code of the ID, the team's scans and sign-ups of that ID use this version. */
    private _store(): Observable<DocumentType> {
        const document = this.document()!;
        const { front, back } = this.images();
        const name = this.name().trim();
        const fields = fieldsToSave(this.rows(), this.bothSides());
        const body = {
            name,
            code: this.code(),
            category: this.category(),
            country: this.country(),
            fields,
            frontImage: front,
            // Kept when only the front is asked for, so the sample still shows both sides.
            backImage: back,
        };
        if (!this.isOwn()) {
            return this._scans
                .createDocumentType({
                    ...body,
                    version: this.edition().trim() || undefined,
                    requiresBackSide: this.bothSides(),
                })
                .pipe(map(({ data }) => data));
        }
        const template = this._template();
        return this._scans
            .updateDocumentType(document._id, { ...body, version: this.edition().trim() || null })
            .pipe(
                switchMap(({ data }) => {
                    const saved = data ?? document;
                    if (!template) return of(saved);
                    return this._scans
                        .updatePromptTemplate(template._id, {
                            active: true,
                            country: this.country(),
                            description: name,
                            documentCategory: this.category(),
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
