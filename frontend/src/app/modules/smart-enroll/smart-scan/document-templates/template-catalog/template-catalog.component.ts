import { NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    output,
    signal,
    viewChild,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { InPlaceService } from 'app/core/screen-design/in-place.service';
import { PageHeadComponent } from 'app/core/screen-design/page-head.component';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { SmartScanService } from '../../smart-scan.service';
import { CopyCodeComponent } from './copy-code.component';
import { DocumentDrawingComponent } from './document-drawing.component';
import { DocumentSampleComponent } from './document-sample.component';
import {
    countryKey,
    drawingOf,
    groupByCountry,
    kindOf,
    partsOf,
    searchCatalog,
    type CatalogCard,
    type CatalogMatch,
    type CountryGroup,
} from './template-catalog.util';
import { TemplateWordsService } from './template-words.service';

/** Rows of one country before "Show all". The United States has 51. */
const FIRST_ROWS = 8;
/** Results shown with their rows. The countries after that stay closed. */
const OPEN_RESULTS = 10;

interface CountryRow {
    key: string;
    name: string;
    flag: string | null;
    about: string;
}

/** Finds an ID by its country, its name or a field on it, and shows what is read from it. */
@Component({
    selector: 'template-catalog',
    standalone: true,
    imports: [
        CopyCodeComponent,
        DocumentDrawingComponent,
        DocumentSampleComponent,
        NgTemplateOutlet,
        PageHeadComponent,
        RouterLink,
        TranslocoPipe,
    ],
    templateUrl: './template-catalog.component.html',
    styleUrls: [
        '../../../../../core/screen-design/admin-look.scss',
        './template-catalog.component.scss',
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'block w-full min-h-screen bg-stone-50 dark:bg-gray-950' },
})
export class TemplateCatalogComponent {
    private readonly _router = inject(Router);
    private readonly _route = inject(ActivatedRoute);
    private readonly _place = inject(InPlaceService);
    private readonly _scans = inject(SmartScanService);
    readonly words = inject(TemplateWordsService);

    readonly cards = input.required<CatalogCard[]>();
    readonly loading = input(false);
    readonly failed = input(false);
    /** Where the last scan came from. */
    readonly lastCountry = input('');
    readonly basePath = input.required<string>();
    readonly scanPath = input.required<string>();

    readonly retry = output<void>();
    readonly chooseSides = output<CatalogCard>();

    private readonly _params = toSignal(this._route.queryParamMap, {
        initialValue: this._route.snapshot.queryParamMap,
    });
    private readonly _back = viewChild<ElementRef<HTMLElement>>('back');
    private readonly _search = viewChild<ElementRef<HTMLInputElement>>('search');

    readonly query = signal('');
    /** Countries whose whole list is open. */
    readonly whole = signal<ReadonlySet<string>>(new Set());

    readonly mine = computed(() => this.cards().filter((card) => card.owned));
    readonly shared = computed(() => this.cards().filter((card) => !card.owned));
    readonly countries = computed(
        () => new Set(this.shared().map((card) => countryKey(card.country)))
    );
    /** "Any country" isn't one. */
    readonly countryCount = computed(
        () => [...this.countries()].filter((key) => key !== 'world').length
    );

    /** The country in the link, else where the last scan came from, else Colombia. */
    readonly openCountry = computed(() => {
        const known = this.countries();
        const asked = countryKey(this._params().get('country') ?? '');
        const wanted = [asked, countryKey(this.lastCountry()), 'colombia'].find(
            (key) => key && known.has(key)
        );
        return wanted ?? [...known][0] ?? '';
    });
    readonly isLastCountry = computed(
        () => !!this.lastCountry() && this.openCountry() === countryKey(this.lastCountry())
    );
    readonly openCards = computed(() =>
        this.shared()
            .filter((card) => countryKey(card.country) === this.openCountry())
            .map((card): CatalogMatch => ({ card, onDocument: '', label: '' }))
    );
    readonly mineRows = computed(() =>
        this.mine().map((card): CatalogMatch => ({ card, onDocument: '', label: '' }))
    );

    readonly otherCountries = computed(() => {
        const groups = groupByCountry(
            this.shared().map((card) => ({ card, onDocument: '', label: '' })),
            ''
        ).filter((group) => group.key !== this.openCountry());
        const rows = groups.map((group) => this._countryRow(group));
        const collator = new Intl.Collator(this.words.lang());
        return rows.sort(
            (left, right) =>
                Number(right.key === 'world') - Number(left.key === 'world') ||
                collator.compare(left.name, right.name)
        );
    });

    readonly found = computed(() =>
        searchCatalog(this.cards(), this.query(), {
            country: (card) => this.words.country(card.country),
            kind: (card) => this.kind(card),
            field: (field) => this.words.field(field),
        })
    );
    readonly searching = computed(() => !!this.query().trim());
    readonly results = computed(() => groupByCountry(this.found().matches, this.openCountry()));
    private readonly _opened = signal<ReadonlySet<string>>(new Set());
    /** The first country always, then as many as fit, then the ones opened by hand. */
    readonly openResults = computed(() => {
        let rows = 0;
        return this.results().filter((group, index) => {
            const fits = index === 0 || rows + group.matches.length <= OPEN_RESULTS;
            if (fits) rows += Math.min(group.matches.length, FIRST_ROWS);
            return fits || this._opened().has(group.key);
        });
    });
    readonly closedResults = computed(() => {
        const open = new Set(this.openResults());
        return this.results()
            .filter((group) => !open.has(group))
            .map((group) => this._countryRow(group));
    });
    readonly title = computed(() => {
        const { matches, byField } = this.found();
        if (!this.searching()) return this.words.say('title');
        if (!matches.length) return this.words.say('found.none', { query: this.query().trim() });
        const count = this.words.count('ids', matches.length);
        return byField
            ? this.words.say('found.field', { count, field: this._foundField() })
            : this.words.say('found.name', { count });
    });

    /** How many IDs there are to choose from, once they are here. */
    readonly ready = computed(() => {
        if (this.loading() || this.failed()) return '';
        const mine = this.mine().length;
        const all = this.words.say('ready', {
            count: this.shared().length,
            countries: this.countryCount(),
        });
        return mine
            ? `${all} ${this.words.say(mine === 1 ? 'yoursOne' : 'yoursMany', { count: mine })}`
            : all;
    });

    /** Named in the link, so on a phone it has its own view and the browser's back button leaves it. */
    readonly asked = computed(() => {
        const id = this._params().get('document');
        return id ? (this.cards().find((card) => card.id === id) ?? null) : null;
    });
    readonly shown = computed(() => {
        const asked = this.asked();
        if (!this.searching()) return asked ?? this.openCards()[0]?.card ?? this.cards()[0] ?? null;
        const rows = this.found().matches;
        return (
            rows.find((row) => row.card === asked)?.card ??
            this.openResults()[0]?.matches[0]?.card ??
            asked
        );
    });
    readonly foundLabel = computed(() => {
        const card = this.shown();
        return this.searching()
            ? (this.found().matches.find((row) => row.card === card)?.label ?? '')
            : '';
    });

    /** Thumbnails that didn't load. */
    readonly brokenPictures = signal<ReadonlySet<string>>(new Set());
    readonly labels = computed(() => [
        ...new Set((this.shown()?.fields ?? []).map((field) => this.words.field(field))),
    ]);

    /** Its reading template says whether the scan asks for the back. */
    private readonly _shownTemplate = toSignal(
        toObservable(computed(() => this.shown()?.documentType?._id)).pipe(
            distinctUntilChanged(),
            switchMap((id) =>
                id
                    ? this._scans.getTemplateOf(id).pipe(
                          map((template) => ({ id, template })),
                          catchError(() => of(null))
                      )
                    : of(null)
            )
        ),
        { initialValue: null }
    );
    /** The team's version of the ID on show. Scans use it instead of Verifik's. */
    readonly ownVersion = computed(() => {
        const card = this.shown();
        if (!card || card.owned || !card.code) return null;
        return this.mine().find((own) => own.documentType && own.code === card.code) ?? null;
    });

    readonly suggestions = computed(() => [
        this.words.say('kind.passport'),
        this.words.say('kind.license'),
        this.words.say('field.blood'),
    ]);

    readonly drawing = drawingOf;

    kind(card: CatalogCard): string {
        return this.words.say(`kind.${kindOf(card)}`);
    }

    about(row: CatalogMatch): string {
        const { card } = row;
        const fields = this.words.count('fields', card.fields.length);
        if (card.owned)
            return card.country ? `${this.words.country(card.country)}, ${fields}` : fields;
        return row.label ? this.kind(card) : `${this.kind(card)}, ${fields}`;
    }

    aboutShown(card: CatalogCard): string {
        const country = this.words.country(card.country);
        if (card.owned) return this.words.say('panel.yours', { country });
        const back = this.needsBack(card);
        return this.words.say(back ? 'panel.bothSides' : 'panel.oneSide', { country });
    }

    needsBack(card: CatalogCard): boolean {
        if (card.unlinkedPrompt) return !!card.requiresBackSide;
        const loaded = this._shownTemplate();
        if (loaded?.template && loaded.id === card.id) return !!loaded.template.requiresBackSide;
        return !!card.backImage || card.fields.some((field) => field.page === 1);
    }

    picture(card: CatalogCard, side: 'front' | 'back' = 'front'): string {
        return (side === 'back' ? card.backImage : card.frontImage) ?? '';
    }

    pictureFailed(url: string): void {
        this.brokenPictures.update((urls) => new Set(urls).add(url));
    }

    rowsOf(key: string, matches: CatalogMatch[]): CatalogMatch[] {
        return this.whole().has(key) || matches.length <= FIRST_ROWS + 1
            ? matches
            : matches.slice(0, FIRST_ROWS);
    }

    showWhole(key: string): void {
        this.whole.update((keys) => new Set(keys).add(key));
    }

    find(value: string): void {
        this.query.set(value);
        this.whole.set(new Set());
        this._opened.set(new Set());
    }

    clear(): void {
        this.find('');
        this._search()?.nativeElement.focus();
    }

    openResult(key: string): void {
        this._opened.update((keys) => new Set(keys).add(key));
    }

    openCountryRow(key: string): void {
        this._go({ country: key, document: null }, () => document.getElementById('open-country'));
    }

    choose(card: CatalogCard): void {
        // Only a narrow page swaps the list for the ID, and only there the way back is on the page.
        this._go({ document: card.id }, () => this._back()?.nativeElement);
    }

    backToList(): void {
        const id = this.asked()?.id;
        this._go({ document: null }, () => (id ? document.getElementById(`doc-${id}`) : null));
    }

    scan(card: CatalogCard): void {
        this._router.navigate([this.scanPath(), 'new'], {
            queryParams: {
                country: countryKey(card.country),
                documentType: card.code,
                step: 'upload',
            },
        });
    }

    chooseFields(card: CatalogCard): void {
        const own = card.owned ? card : this.ownVersion();
        if (own) this._router.navigate([this.basePath(), own.id]);
        else this._router.navigate([this.basePath(), 'new'], { queryParams: { fork: card.id } });
    }

    /** "Blood type" for "blood": the label most of the results have. */
    private _foundField(): string {
        const counts = new Map<string, number>();
        for (const { label } of this.found().matches)
            counts.set(label, (counts.get(label) ?? 0) + 1);
        return [...counts].sort((left, right) => right[1] - left[1])[0]?.[0] ?? '';
    }

    private _countryRow(group: CountryGroup): CountryRow {
        const about = partsOf(group.matches.map((row) => row.card))
            .map((part, index) => {
                if ('name' in part) return part.name;
                const text =
                    'kind' in part
                        ? this.words.say(`kind.${part.kind}`)
                        : this.words.say('licenses', { count: part.licenses });
                return index
                    ? text.charAt(0).toLocaleLowerCase(this.words.lang()) + text.slice(1)
                    : text;
            })
            .join(', ');
        return {
            key: group.key,
            name: this.words.country(group.key),
            flag: this.words.flag(group.key),
            about,
        };
    }

    private _go(
        queryParams: Record<string, string | null>,
        target?: () => HTMLElement | null | undefined
    ): void {
        this._place.go(this._route, queryParams, target);
    }
}
