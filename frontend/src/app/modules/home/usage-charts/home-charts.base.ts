import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, Directive, effect, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { FuseConfigService } from '@fuse/services/config/config.service';
import type { FuseConfig } from '@fuse/services/config/config.types';
import { TranslocoService } from '@jsverse/transloco';
import type { ApexOptions } from 'ng-apexcharts';
import { catchError, map, of, switchMap } from 'rxjs';
import {
    aggregateWeeklyBuckets,
    buildTopEndpointsPodium,
    computeNiceIntegerYAxisMax,
    dropFutureDays,
    hasWeeklyActivity,
    humanizeServiceCode,
    PodiumEntry,
    resolveServiceDistributionItems,
    ServiceDistributionItem,
} from '../home-dashboard.util';
import { DashboardData, HomeService } from '../home.service';
import type { UsageGlobeService } from '../usage-globe/usage-globe.component';

interface ChartTheme {
    isDark: boolean;
    tooltipTheme: 'light' | 'dark';
    chartForeColor: string;
    axisLabelColor: string;
    gridBorderColor: string;
    chartBg: string;
    surfaceBg: string;
    areaColors: string[];
    barColor: string;
    dataLabelColor: string;
}

/** The charts of the account's use: credits by week, month and year, requests and services. */
@Directive()
export abstract class HomeChartsBase {
    protected readonly _destroyRef = inject(DestroyRef);
    protected readonly _homeService = inject(HomeService);
    protected readonly _transloco = inject(TranslocoService);
    protected readonly _router = inject(Router);
    private readonly _document = inject(DOCUMENT);
    private readonly _fuseConfig = inject(FuseConfigService);
    private _schemeAutoListenerCleanup: (() => void) | null = null;

    loading = this._homeService.loading;
    dashboardData = this._homeService.dashboardData;

    /** Active language, emitted only after that language's catalog has loaded. */
    protected readonly _lang = toSignal(
        this._transloco.langChanges$.pipe(
            switchMap((lang) => this._transloco.load(lang).pipe(map(() => lang), catchError(() => of(lang))))
        ),
        { initialValue: this._transloco.getActiveLang() }
    );

    chartWeeklyExpenses: ApexOptions | null = null;
    chartMonthlyExpenses: ApexOptions | null = null;
    chartYearlyExpenses: ApexOptions | null = null;
    chartDistribution: ApexOptions | null = null;
    chartLastMonth: ApexOptions | null = null;
    chartUsageLine: ApexOptions | null = null;

    /** Combined podium: dashboard.topCodes.overall enriched with `failed` and monthly `top-sales` fallback */
    podium = computed<PodiumEntry[]>(() => {
        this._lang();
        return buildTopEndpointsPodium(
            this.dashboardData()?.topCodes?.overall,
            this._homeService.topSalesData(),
            (code) => this.getApiDisplayName(code)
        );
    });

    /** Normalized Service Distribution rows shared by the Donut chart and progress breakdown */
    distributionItems = computed<ServiceDistributionItem[]>(() => {
        this._lang();
        return resolveServiceDistributionItems(
            this.dashboardData()?.distribution,
            (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory)
        );
    });

    hasDistributionTraffic = computed<boolean>(() =>
        this.distributionItems().some((item) => item.count > 0)
    );

    hasWeeklyUsageData = computed<boolean>(() =>
        hasWeeklyActivity(aggregateWeeklyBuckets(this.dashboardData()?.topCodes?.series))
    );

    /** Top services this month for the globe panel, from the existing top-sales call. */
    globeServices = computed<UsageGlobeService[]>(() =>
        [...(this._homeService.topSalesData() ?? [])]
            .sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
            .slice(0, 3)
            .map((entry) => ({ code: entry._id, label: this.getApiDisplayName(entry._id), count: entry.total ?? 0 }))
    );

    constructor() {
        effect(() => {
            const data = this.dashboardData();
            if (!data) {
                this._resetCharts();
                return;
            }
            this._buildCharts(data);
        });

        this._installApexSvgFix();
        this._destroyRef.onDestroy(() => this._detachSchemeAutoListener());

        this._fuseConfig.config$.pipe(takeUntilDestroyed()).subscribe((config: FuseConfig) => {
            if (config.scheme === 'auto') {
                this._attachSchemeAutoListener();
            } else {
                this._detachSchemeAutoListener();
            }
            this._scheduleRebuildCharts();
        });
    }

    /**
     * Display name for an API or plan code.
     * Reads the active language so podium and globe labels recompute after a language change.
     */
    getApiDisplayName(code: string): string {
        this._lang();
        const key = `appFeatures.${code}.title`;
        const translated = this._transloco.translate(key);
        return translated !== key ? translated : code;
    }

    /**
     * Resolves clean localized display label for raw service distribution categories.
     */
    getServiceDisplayName(canonicalKey: string, rawCategory: string): string {
        this._lang();
        const key = `home.stats.services.${canonicalKey}`;
        const translated = this._transloco.translate(key);
        if (translated !== key) {
            return translated;
        }
        return humanizeServiceCode(rawCategory) || rawCategory;
    }

    /** Sum helper for KPIs above the last-30-days chart. */
    sumSeries(data: number[] | undefined | null): number {
        if (!Array.isArray(data)) return 0;
        return data.reduce((acc, val) => acc + (Number(val) || 0), 0);
    }

    /** Percentage helper, safe against div-by-zero. */
    percentOf(part: number, total: number): string {
        if (!total) return '0';
        return ((part * 100) / total).toFixed(1);
    }

    /** Format a credit amount for the expenses sparklines. */
    formatCredits(value: number | null | undefined): string {
        const n = Math.abs(Number(value) || 0);
        return n.toFixed(2);
    }

    private _resetCharts(): void {
        this.chartWeeklyExpenses = null;
        this.chartMonthlyExpenses = null;
        this.chartYearlyExpenses = null;
        this.chartDistribution = null;
        this.chartLastMonth = null;
        this.chartUsageLine = null;
    }

    private _chartTheme(): ChartTheme {
        const isDark = Boolean(this._document.body?.classList.contains('dark'));

        if (!isDark) {
            return {
                isDark: false,
                tooltipTheme: 'dark',
                chartForeColor: '#18181b',
                axisLabelColor: '#71717a',
                gridBorderColor: 'rgba(228, 228, 231, 0.9)',
                chartBg: 'transparent',
                surfaceBg: '#ffffff',
                areaColors: ['#2642FF', '#F43F5E'],
                barColor: '#2642FF',
                dataLabelColor: '#3f3f46',
            };
        }

        return {
            isDark: true,
            tooltipTheme: 'dark',
            chartForeColor: '#fafafa',
            axisLabelColor: '#a1a1aa',
            gridBorderColor: 'rgba(63, 63, 70, 0.5)',
            chartBg: 'transparent',
            surfaceBg: '#18181b',
            areaColors: ['#60A5FA', '#FB7185'],
            barColor: '#60A5FA',
            dataLabelColor: '#e4e4e7',
        };
    }

    private _attachSchemeAutoListener(): void {
        this._detachSchemeAutoListener();
        const win = this._document.defaultView;
        if (!win || typeof win.matchMedia !== 'function') return;

        const mql = win.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (): void => this._scheduleRebuildCharts();

        mql.addEventListener('change', onChange);
        this._schemeAutoListenerCleanup = (): void => mql.removeEventListener('change', onChange);
    }

    private _detachSchemeAutoListener(): void {
        this._schemeAutoListenerCleanup?.();
        this._schemeAutoListenerCleanup = null;
    }

    /** Defer so `body.light` / `body.dark` matches Fuse layout after config changes. */
    private _scheduleRebuildCharts(): void {
        const win = this._document.defaultView;
        if (!win) return;
        win.setTimeout(() => this._rebuildChartsIfLoaded(), 0);
    }

    private _rebuildChartsIfLoaded(): void {
        const data = this.dashboardData();
        if (!data) {
            this._resetCharts();
            return;
        }
        this._buildCharts(data);
    }

    private _buildCharts(data: DashboardData): void {
        const theme = this._chartTheme();

        this.chartWeeklyExpenses = data.weeklyExpenses
            ? this._buildExpenseSparkline(data.weeklyExpenses, '#0EA5E9', theme)
            : null;
        this.chartMonthlyExpenses = data.monthlyExpenses
            ? this._buildExpenseSparkline(data.monthlyExpenses, '#10B981', theme)
            : null;
        this.chartYearlyExpenses = data.yearlyExpenses
            ? this._buildExpenseSparkline(data.yearlyExpenses, '#F43F5E', theme)
            : null;
        this.chartLastMonth = data.lastMonthRequests
            ? this._buildLastMonthArea(data.lastMonthRequests, theme)
            : null;
        this.chartDistribution = data.distribution
            ? this._buildDistributionDonut(data.distribution, theme)
            : null;
        this.chartUsageLine = data.topCodes ? this._buildUsageBars(dropFutureDays(data.topCodes), theme) : null;
    }

    private _buildExpenseSparkline(
        seriesData: { labels: string[]; series: any[] },
        color: string,
        theme: ChartTheme
    ): ApexOptions {
        const data = (seriesData.series ?? []).map((num: number) => Math.abs(Number(num) || 0));

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'line',
                sparkline: { enabled: true },
            },
            colors: [color],
            series: [{ name: 'Credits', data }],
            stroke: { curve: 'smooth', width: 2.5 },
            tooltip: { theme: theme.tooltipTheme },
            xaxis: {
                type: 'category',
                categories: seriesData.labels ?? [],
            },
            yaxis: {
                labels: {
                    formatter: (val: number): string => this.formatCredits(val),
                },
            },
        };
    }

    private _buildLastMonthArea(
        seriesData: { labels: string[]; series: any[] },
        theme: ChartTheme
    ): ApexOptions {
        const rawSeries = seriesData.series ?? [];
        const allValues = rawSeries.flatMap((entry: { data?: number[] }) =>
            Array.isArray(entry?.data) ? entry.data.map((n) => Number(n) || 0) : []
        );
        const yMax = computeNiceIntegerYAxisMax(allValues, 4);

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'area',
                toolbar: { show: false },
                zoom: { enabled: false },
            },
            colors: theme.areaColors,
            dataLabels: { enabled: false },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: theme.isDark ? 0.34 : 0.24,
                    opacityTo: 0.02,
                    stops: [0, 92, 100],
                },
            },
            grid: {
                show: true,
                borderColor: theme.gridBorderColor,
                strokeDashArray: 4,
                xaxis: { lines: { show: false } },
                padding: { top: 8, right: 10, bottom: 2, left: 6 },
            },
            legend: { show: false },
            series: rawSeries,
            stroke: { curve: 'smooth', width: [2.5, 2], dashArray: [0, 4] },
            tooltip: {
                followCursor: true,
                shared: true,
                theme: theme.tooltipTheme,
                x: { format: 'MMM dd, yyyy' },
            },
            xaxis: {
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: {
                    rotate: 0,
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                },
                tickAmount: 4,
                tooltip: { enabled: false },
                type: 'category',
                categories: seriesData.labels ?? [],
            },
            yaxis: {
                show: true,
                min: 0,
                max: yMax,
                tickAmount: 4,
                forceNiceScale: true,
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                    formatter: (val: number): string => String(Math.round(val)),
                },
            },
        };
    }

    private _buildDistributionDonut(
        distribution: { categories: string[]; series: { name: string; data: number[] }[] },
        theme: ChartTheme
    ): ApexOptions {
        const items = resolveServiceDistributionItems(
            distribution,
            (canonicalKey, rawCategory) => this.getServiceDisplayName(canonicalKey, rawCategory)
        );

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'donut',
            },
            colors: items.map((item) => item.color),
            dataLabels: { enabled: false },
            labels: items.map((item) => item.label),
            legend: { show: false },
            plotOptions: {
                pie: {
                    expandOnClick: false,
                    donut: {
                        size: '70%',
                        labels: { show: false },
                    },
                },
            },
            series: items.map((item) => item.count),
            stroke: {
                width: 2,
                colors: [theme.surfaceBg],
            },
            tooltip: {
                theme: theme.tooltipTheme,
                y: {
                    formatter: (val: number): string => `${Math.round(Number(val) || 0)}`,
                },
            },
        };
    }

    private _buildUsageBars(
        topCodes: { labels: string[]; series: { date: string; count: number }[][] },
        theme: ChartTheme
    ): ApexOptions {
        const aggregated = aggregateWeeklyBuckets(topCodes.series);
        const yMax = computeNiceIntegerYAxisMax(aggregated, 4);

        return {
            chart: {
                animations: { enabled: false },
                fontFamily: 'inherit',
                foreColor: theme.chartForeColor,
                background: theme.chartBg,
                height: '100%',
                type: 'bar',
                toolbar: { show: false },
                zoom: { enabled: false },
            },
            colors: [theme.barColor],
            dataLabels: { enabled: false },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: theme.isDark ? 'dark' : 'light',
                    type: 'vertical',
                    shadeIntensity: 0.2,
                    opacityFrom: 0.96,
                    opacityTo: 0.65,
                    stops: [0, 100],
                },
            },
            grid: {
                borderColor: theme.gridBorderColor,
                strokeDashArray: 4,
                xaxis: { lines: { show: false } },
                padding: { top: 8, right: 8, bottom: 2, left: 6 },
            },
            labels: topCodes.labels ?? [],
            legend: { show: false },
            plotOptions: {
                bar: {
                    borderRadius: 6,
                    borderRadiusApplication: 'end',
                    columnWidth: '46%',
                },
            },
            series: [
                {
                    name: 'Requests',
                    data: aggregated,
                },
            ],
            states: {
                hover: { filter: { type: 'darken', value: 0.85 } as any },
            },
            stroke: { width: 0 },
            tooltip: {
                followCursor: true,
                theme: theme.tooltipTheme,
                y: {
                    formatter: (val: number): string => `${Math.round(Number(val) || 0)}`,
                },
            },
            xaxis: {
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                },
                tooltip: { enabled: false },
            },
            yaxis: {
                min: 0,
                max: yMax,
                tickAmount: 4,
                forceNiceScale: true,
                labels: {
                    style: { colors: theme.axisLabelColor, fontSize: '11px' },
                    formatter: (val: number): string => String(Math.round(val)),
                },
            },
        };
    }

    /**
     * Install ApexCharts global mounted/updated hook to fix `url(#id)` references on
     * SVG fills that get broken when a `<base>` tag is present (renders gradients as
     * black). Ported from verifik-client-panel dashboard.
     */
    private _installApexSvgFix(): void {
        const apexGlobal = (window as any)['Apex'] ?? {};
        (window as any)['Apex'] = {
            ...apexGlobal,
            chart: {
                ...(apexGlobal.chart ?? {}),
                events: {
                    ...((apexGlobal.chart && apexGlobal.chart.events) ?? {}),
                    mounted: (chart: any): void => this._fixSvgFill(chart.el),
                    updated: (chart: any): void => this._fixSvgFill(chart.el),
                },
            },
        };
    }

    private _fixSvgFill(element: Element | null): void {
        if (!element) return;

        const currentURL = this._router.url;

        Array.from(element.querySelectorAll('*[fill]'))
            .filter((el) => el.getAttribute('fill')?.indexOf('url(') !== -1)
            .forEach((el) => {
                const attrVal = el.getAttribute('fill') as string;
                el.setAttribute('fill', `url(${currentURL}${attrVal.slice(attrVal.indexOf('#'))}`);
            });
    }
}
