import { CommonModule, DOCUMENT } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    input,
    OnInit,
    signal,
    ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { FleetNavComponent } from '../fleet-nav.component';
import {
    DemoVertical,
    DemoViewMode,
    DriverScenarioProfile,
    LiveDemoI18nKey,
    LiveDemoStore,
    RightPanelTab,
    ScenarioId,
} from './core';
import {
    AdaptivePolicyPanelComponent,
    CostRoiPanelComponent,
    CryptoProofDialogComponent,
    DriverPhoneSimulatorComponent,
    FlowComparisonPanelComponent,
    TimelineDockComponent,
} from './panels';
import { BlueprintFlow2dComponent } from './stage-2d';
import { IsometricStage3dComponent } from './stage-3d';

interface RightTabOption {
    id: RightPanelTab;
    icon: string;
    labelEn: string;
    labelEs: string;
}

const RIGHT_TABS: readonly RightTabOption[] = [
    {
        id: 'driver',
        icon: 'smartphone',
        labelEn: 'Driver',
        labelEs: 'Conductor',
    },
    {
        id: 'policy',
        icon: 'tune',
        labelEn: 'Policy',
        labelEs: 'Política',
    },
    {
        id: 'roi',
        icon: 'savings',
        labelEn: 'ROI',
        labelEs: 'ROI',
    },
    {
        id: 'flows',
        icon: 'hub',
        labelEn: 'Flows',
        labelEs: 'Flujos',
    },
];

@Component({
    selector: 'fleet-live-demo',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        TranslocoModule,
        MatIconModule,
        FleetNavComponent,
        IsometricStage3dComponent,
        BlueprintFlow2dComponent,
        DriverPhoneSimulatorComponent,
        AdaptivePolicyPanelComponent,
        CostRoiPanelComponent,
        FlowComparisonPanelComponent,
        TimelineDockComponent,
        CryptoProofDialogComponent,
    ],
    templateUrl: './fleet-live-demo.component.html',
    styleUrls: ['./fleet-live-demo.component.scss'],
})
export class FleetLiveDemoComponent implements OnInit {
    readonly store = inject(LiveDemoStore);
    private readonly _transloco = inject(TranslocoService);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _doc = inject(DOCUMENT);
    private readonly _cdr = inject(ChangeDetectorRef);

    /** Inside another page, without SmartFleet's own menu on top. */
    readonly embedded = input(false);

    @ViewChild('stageHeading') stageHeadingRef?: ElementRef<HTMLHeadingElement>;

    readonly rightTabs = RIGHT_TABS;
    readonly railCollapsed = signal<boolean>(false);

    readonly isImpostorActive = computed<boolean>(() => {
        return (
            this.store.manualImpostorActive() ||
            this.store.decryptOutcome() === 'impostor-blocked' ||
            this.store.currentDayPoint().eventType === 'impostor-blocked'
        );
    });

    readonly stageHeadingText = computed<string>(() => {
        const scenario = this.store.activeScenario();
        const lang = this.store.lang();
        const modeLabel =
            this.store.viewMode() === '3d'
                ? this.t('header.view.3d')
                : this.t('header.view.2d');
        const scenarioTitle = lang === 'es' ? scenario.titleEs : scenario.titleEn;
        return `${modeLabel} · ${scenario.code} ${scenarioTitle}`;
    });

    readonly brandTitle = computed<string>(() => {
        return this.store.vertical() === 'logistics'
            ? this.t('brand.title.logistics')
            : this.t('brand.title.ridesharing');
    });

    readonly brandSubtitle = computed<string>(() => {
        const isEs = this.store.lang() === 'es';
        if (this.store.vertical() === 'logistics') {
            return isEs
                ? 'Compuerta Logística y Antifraude · Bogotá'
                : 'Logistics Gate & Fraud Prevention · Bogotá';
        }
        return isEs
            ? 'KYC y Verificación de Turno · Bogotá'
            : 'Driver KYC & Shift Verification · Bogotá';
    });

    readonly impostorChipLabel = computed<string>(() => {
        const scenario = this.store.activeScenario();
        return this.store.lang() === 'es'
            ? `${scenario.code}: Impostor Bloqueado`
            : `${scenario.code}: Impostor Blocked`;
    });

    ngOnInit(): void {
        const syncLang = (rawLang: string | null | undefined): void => {
            const normalized = (rawLang || '').toLowerCase();
            this.store.setLang(normalized.startsWith('es') ? 'es' : 'en');
        };
        syncLang(this._transloco.getActiveLang());
        this._transloco.langChanges$
            .pipe(takeUntilDestroyed(this._destroyRef))
            .subscribe((lang) => syncLang(lang));
        void this.store.bootstrapLiveCrypto();
    }

    t(key: LiveDemoI18nKey): string {
        return this.store.translate(key);
    }

    scenarioTitle(scenario: DriverScenarioProfile): string {
        return this.store.lang() === 'es' ? scenario.titleEs : scenario.titleEn;
    }

    scenarioSubtitle(scenario: DriverScenarioProfile): string {
        return this.store.lang() === 'es'
            ? scenario.subtitleEs
            : scenario.subtitleEn;
    }

    scenarioTone(scenario: DriverScenarioProfile): 'emerald' | 'blue' | 'rose' | 'slate' {
        switch (scenario.id) {
            case 'happy-path':
                return 'emerald';
            case 'high-watch':
                return 'blue';
            case 'impostor-blocked':
                return 'rose';
            case 'logistics-hub':
                return 'slate';
        }
    }

    scenarioIcon(scenario: DriverScenarioProfile): string {
        switch (scenario.id) {
            case 'happy-path':
                return 'verified_user';
            case 'high-watch':
                return 'visibility';
            case 'impostor-blocked':
                return 'gpp_bad';
            case 'logistics-hub':
                return 'local_shipping';
        }
    }

    tabLabel(tab: RightTabOption): string {
        return this.store.lang() === 'es' ? tab.labelEs : tab.labelEn;
    }

    onSelectVertical(vertical: DemoVertical): void {
        if (this.store.vertical() === vertical) {
            return;
        }
        this.runStageTransition(() => {
            this.store.setVertical(vertical);
        }, false);
    }

    onSelectViewMode(mode: DemoViewMode): void {
        if (this.store.viewMode() === mode) {
            return;
        }
        this.runStageTransition(() => {
            this.store.setViewMode(mode);
        }, true);
    }

    onSelectScenario(id: ScenarioId): void {
        if (this.store.activeScenarioId() === id) {
            return;
        }
        const prevVertical = this.store.vertical();
        const nextScenario = this.store.scenarios.find((s) => s.id === id);
        const switchesScene =
            nextScenario !== undefined && nextScenario.vertical !== prevVertical;

        if (switchesScene) {
            this.runStageTransition(() => {
                this.store.selectScenario(id);
            }, false);
        } else {
            this.store.selectScenario(id);
        }
    }

    onTogglePause(): void {
        this.store.togglePause();
    }

    onOpenCryptoProof(): void {
        this.store.setCryptoDialogOpen(true);
    }

    onSearchInput(event: Event): void {
        const value = (event.target as HTMLInputElement | null)?.value ?? '';
        this.store.setSearchQuery(value);
    }

    onClearSearch(): void {
        this.store.setSearchQuery('');
    }

    onToggleRail(): void {
        this.railCollapsed.update((collapsed) => !collapsed);
    }

    onSelectRightTab(tab: RightPanelTab): void {
        this.store.setRightTab(tab);
    }

    onRightTabKeydown(event: KeyboardEvent, index: number): void {
        const count = this.rightTabs.length;
        let nextIndex: number | null = null;

        if (event.key === 'ArrowRight') {
            nextIndex = (index + 1) % count;
        } else if (event.key === 'ArrowLeft') {
            nextIndex = (index - 1 + count) % count;
        } else if (event.key === 'Home') {
            nextIndex = 0;
        } else if (event.key === 'End') {
            nextIndex = count - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            const nextTab = this.rightTabs[nextIndex];
            this.store.setRightTab(nextTab.id);
            const btn = this._doc.getElementById(`demo-right-tab-${nextTab.id}`);
            btn?.focus();
        }
    }

    private runStageTransition(action: () => void, focusStage: boolean): void {
        const reducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const doc = this._doc as Document & {
            startViewTransition?: (cb: () => void | Promise<void>) => {
                finished: Promise<void>;
            };
        };

        const focusHeading = (): void => {
            if (!focusStage) {
                return;
            }
            requestAnimationFrame(() => {
                this.stageHeadingRef?.nativeElement?.focus({
                    preventScroll: true,
                });
            });
        };

        if (!reducedMotion && typeof doc.startViewTransition === 'function') {
            const transition = doc.startViewTransition(() => {
                action();
                this._cdr.detectChanges();
            });
            transition.finished.then(focusHeading, focusHeading);
        } else {
            action();
            if (focusStage) {
                this._cdr.detectChanges();
                focusHeading();
            }
        }
    }
}
