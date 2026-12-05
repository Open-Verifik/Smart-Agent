import { ApexOptions } from 'ng-apexcharts';

export interface DeviceChartPoint {
    label: string;
    newDevices: number;
    returningDevices: number;
}

const textColor = (dark: boolean): string => (dark ? '#cbd5e1' : '#57534e');
const gridColor = (dark: boolean): string =>
    dark ? 'rgba(148,163,184,0.16)' : 'rgba(204,205,214,0.95)';

/** Grouped bars: new vs returning devices per day. */
export const buildNewReturningChart = (
    points: DeviceChartPoint[],
    dark: boolean,
    names: { created: string; returning: string }
): ApexOptions => ({
    chart: {
        type: 'bar',
        height: 260,
        toolbar: { show: false },
        fontFamily: 'inherit',
        foreColor: textColor(dark),
        animations: { enabled: false },
        parentHeightOffset: 0,
    },
    plotOptions: { bar: { borderRadius: 3, columnWidth: '58%' } },
    colors: points.some((point) => point.returningDevices > 0)
        ? ['#4f46e5', '#a8a29e']
        : ['#4f46e5'],
    series: [
        { name: names.created, data: points.map((point) => point.newDevices) },
        ...(points.some((point) => point.returningDevices > 0)
            ? [{ name: names.returning, data: points.map((point) => point.returningDevices) }]
            : []),
    ],
    xaxis: {
        categories: points.map((point) => point.label),
        labels: { rotate: 0, hideOverlappingLabels: true, trim: true },
        axisBorder: { show: false },
        axisTicks: { show: false },
    },
    yaxis: {
        labels: { formatter: (value: number) => `${Math.round(value)}` },
        min: 0,
        forceNiceScale: true,
    },
    dataLabels: { enabled: false },
    grid: { borderColor: gridColor(dark), strokeDashArray: 3 },
    legend: { position: 'top', horizontalAlign: 'left', fontSize: '12px' },
    tooltip: { theme: dark ? 'dark' : 'light', shared: true, intersect: false },
});

/** Donut of VPN, hosting, and the rest of the unique-device base. */
export const buildNetworkShareChart = (
    slices: { label: string; value: number }[],
    dark: boolean
): ApexOptions | null => {
    const usable = slices.filter((slice) => slice.value > 0);
    if (!usable.length) return null;
    return {
        chart: {
            type: 'donut',
            height: 260,
            toolbar: { show: false },
            fontFamily: 'inherit',
            foreColor: textColor(dark),
            animations: { enabled: false },
        },
        series: usable.map((slice) => slice.value),
        labels: usable.map((slice) => slice.label),
        colors: ['#b45309', '#78716c', '#4f46e5'].slice(0, usable.length),
        plotOptions: { pie: { donut: { size: '68%' } } },
        dataLabels: { enabled: false },
        stroke: { width: 0 },
        legend: { position: 'bottom', fontSize: '12px' },
        tooltip: { theme: dark ? 'dark' : 'light' },
    };
};
