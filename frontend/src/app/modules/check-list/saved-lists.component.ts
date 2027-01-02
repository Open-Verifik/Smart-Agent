import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FuseConfirmationService } from '@fuse/services/confirmation';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { countryName } from 'app/core/usage/country-geo';
import { ServiceNames } from '../history/service-names.service';
import { countryNameToIso, formatPostmanCountryDisplayName } from '../postman/postman-country.util';
import {
    PostmanTextPromptDialogComponent,
    type PostmanTextPromptData,
} from '../postman/postman-text-prompt-dialog.component';
import { PostmanService } from '../postman/postman.service';
import { isWorldCatalogCountry, resolveCheckListDomains } from './check-list-taxonomy';
import { CheckListService } from './check-list.service';
import type { CheckListPayload, CheckListRecord } from './check-list.types';

interface SavedService {
    code: string;
    name: string;
    country: string;
    iso: string;
}

/**
 * The saved lists of services, beside the services in Postman: open one to try its services, change it or send a
 * batch. They were the Check List page.
 */
@Component({
    selector: 'saved-lists',
    standalone: true,
    imports: [TranslocoPipe],
    templateUrl: './saved-lists.component.html',
    styleUrl: './saved-lists.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SavedListsComponent {
    private readonly _dialog = inject(MatDialog);
    private readonly _confirm = inject(FuseConfirmationService);
    private readonly _lists = inject(CheckListService);
    private readonly _names = inject(ServiceNames);
    private readonly _postman = inject(PostmanService);
    private readonly _router = inject(Router);
    private readonly _transloco = inject(TranslocoService);

    /** The list that the address asks for. */
    readonly wanted = input<string | null>(null);
    /** What is written in Postman's search. */
    readonly search = input('');

    readonly lang = toSignal(this._transloco.langChanges$, {
        initialValue: this._transloco.getActiveLang(),
    });
    readonly loading = this._lists.loading;
    readonly saving = this._lists.saving;
    readonly error = this._lists.error;
    readonly loaded = signal(false);

    private readonly _openId = signal<string | null>(null);
    readonly list = computed(
        () => this._lists.lists().find(({ _id }) => _id === this._openId()) ?? null
    );
    readonly lists = computed(() => {
        const query = this.search().trim().toLowerCase();
        return this._lists.lists().filter(({ name }) => name.toLowerCase().includes(query));
    });

    readonly services = computed<SavedService[]>(() => {
        const lang = this.lang();
        const query = this.search().trim().toLowerCase();
        return (this.list()?.featureCodes ?? [])
            .map((code) => {
                const iso = this._names.country(code);
                const full = this._names.full(code, lang);
                return {
                    code,
                    iso,
                    name: this._names.short(full, iso, lang),
                    country: iso ? countryName(iso, lang) : '',
                };
            })
            .filter((service) =>
                `${service.name} ${service.country} ${service.code}`.toLowerCase().includes(query)
            );
    });

    /** The service that is open in Postman, when the list doesn't have it yet. */
    readonly addable = computed(() => {
        const endpoint = this._postman.selectedEndpoint();
        const list = this.list();
        if (!endpoint?.code || !list || list.featureCodes.includes(endpoint.code)) return null;
        const iso = this._names.country(endpoint.code);
        const full = this._names.full(endpoint.code, this.lang());
        return { endpoint, name: this._names.short(full, iso, this.lang()) };
    });
    readonly openCode = computed(() => this._postman.selectedEndpoint()?.code ?? null);

    /** SmartBatch works in one country, so a list with more asks which one. */
    readonly choosingCountry = signal(false);

    constructor() {
        this._lists.list().subscribe({
            next: () => this.loaded.set(true),
            error: () => this.loaded.set(true),
        });
        effect(() => {
            const wanted = this.wanted();
            untracked(() => {
                if (wanted) this._openId.set(wanted);
            });
        });
    }

    countriesOf(list: CheckListRecord): string {
        return list.countries.map((name) => this.countryLabel(name)).join(', ');
    }

    countryLabel(name: string): string {
        return formatPostmanCountryDisplayName(name, this.lang());
    }

    open(id: string | null): void {
        this.choosingCountry.set(false);
        this._openId.set(id);
    }

    create(): void {
        this._ask('postman.lists.new', '').subscribe((name) => {
            if (!name) return;
            const country = this._postman.selectedCountry();
            this._lists
                .create({
                    name,
                    countries: country && !isWorldCatalogCountry(country) ? [country] : [],
                    domains: [],
                    featureCodes: [],
                    status: 'draft',
                })
                .subscribe({ next: ({ data }) => this.open(data._id), error: () => undefined });
        });
    }

    rename(list: CheckListRecord): void {
        this._ask('postman.lists.rename', list.name).subscribe((name) => {
            if (name && name !== list.name) this._save(list, { name });
        });
    }

    switchStatus(list: CheckListRecord): void {
        this._save(list, { status: list.status === 'active' ? 'draft' : 'active' });
    }

    add(): void {
        const list = this.list();
        const endpoint = this.addable()?.endpoint;
        if (!list || !endpoint?.code) return;

        // The server refuses a service whose country isn't in the list.
        const known = list.countries.some(
            (name) => name.toLowerCase() === (endpoint.country ?? '').toLowerCase()
        );
        const countries =
            known || isWorldCatalogCountry(endpoint.country)
                ? list.countries
                : [...list.countries, endpoint.country];
        this._save(list, {
            countries,
            domains: [...new Set([...list.domains, ...resolveCheckListDomains(endpoint)])],
            featureCodes: [...list.featureCodes, endpoint.code],
        });
    }

    remove(list: CheckListRecord, code: string): void {
        this._save(list, { featureCodes: list.featureCodes.filter((other) => other !== code) });
    }

    /** Postman opens the service that the address names, and its country. */
    tryService(service: SavedService): void {
        void this._router.navigate(['/postman'], {
            queryParams: { code: service.code, country: service.iso.toLowerCase() || 'world' },
            queryParamsHandling: 'merge',
        });
    }

    askDelete(list: CheckListRecord): void {
        const text = (key: string, params = {}): string => this._transloco.translate(key, params);
        this._confirm
            .open({
                title: text('postman.lists.deleteTitle'),
                message: text('checkList.deleteBody', { name: list.name }),
                actions: {
                    confirm: { label: text('checkList.deleteConfirm') },
                    cancel: { label: text('checkList.deleteCancel') },
                },
            })
            .afterClosed()
            .subscribe((result) => {
                if (result !== 'confirmed') return;
                this._lists.destroy(list._id).subscribe({
                    next: () => this.open(null),
                    error: () => this.error.set('checkList.errors.deleteFailed'),
                });
            });
    }

    sendBatch(list: CheckListRecord): void {
        if (list.countries.length === 1) this.batchIn(list, list.countries[0]);
        else this.choosingCountry.set(true);
    }

    batchIn(list: CheckListRecord, country: string): void {
        const iso = countryNameToIso(country)?.toUpperCase();
        // The services of the other countries stay out. The ones of no country go with any.
        const codes = list.featureCodes.filter((code) => {
            const own = this._names.country(code);
            return !own || !iso || own === iso;
        });
        void this._router.navigate(['/smart-batch/create'], {
            queryParams: {
                from: 'check-list',
                checkListId: list._id,
                country,
                codes: codes.join(','),
                name: list.name,
            },
        });
    }

    private _save(list: CheckListRecord, change: Partial<CheckListPayload>): void {
        // The service says what went wrong in `error`.
        this._lists.update(list._id, change).subscribe({ error: () => undefined });
    }

    private _ask(titleKey: string, initialValue: string) {
        const data: PostmanTextPromptData = {
            titleKey,
            labelKey: 'postman.sidebar.folderName',
            initialValue,
            cancelKey: 'postman.sidebar.cancel',
            confirmKey: 'postman.sidebar.save',
        };
        return this._dialog
            .open<PostmanTextPromptDialogComponent, PostmanTextPromptData, string | undefined>(
                PostmanTextPromptDialogComponent,
                { data, width: '360px' }
            )
            .afterClosed();
    }
}
