import type { DrawnTourId } from './drawn-tours';
import type { StageIconName } from './stage-icons';

export type StageAppId =
    | DrawnTourId
    | 'fleet'
    | 'enroll'
    | 'business'
    | 'access';

export interface StageApp {
    id: StageAppId;
    name: string;
    link: string;
    /** What someone of the team must be allowed to see for the app to be listed. */
    resource: string;
    /** `drawn` is made for Home. `live` is the app's own tour, in a frame. `demo` is SmartFleet's live demo. */
    tour: { kind: 'drawn'; id: DrawnTourId } | { kind: 'live'; path: string } | { kind: 'demo' };
    /** The quest that trying this app completes. */
    quest?: string;
    icon: StageIconName;
}

/** Texts are in `home.stage.apps.<id>`. */
export const STAGE_APPS: readonly StageApp[] = [
    {
        id: 'check',
        name: 'SmartCheck',
        link: '/postman',
        resource: 'smartCheckPlayground',
        tour: { kind: 'drawn', id: 'check' },
        quest: 'test_smartcheck',
        icon: 'check',
    },
    {
        id: 'reports',
        name: 'SmartReports',
        link: '/smart-reports/builder',
        resource: 'smartReportsTemplates',
        tour: { kind: 'drawn', id: 'reports' },
        icon: 'reports',
    },
    {
        id: 'fleet',
        name: 'SmartFleet',
        link: '/smart-fleet',
        resource: 'smartFleetAssets',
        tour: { kind: 'demo' },
        icon: 'fleet',
    },
    {
        id: 'enroll',
        name: 'SmartEnroll',
        link: '/smart-enroll/projects',
        resource: 'smartEnrollProjects',
        tour: { kind: 'live', path: '/v4/tour' },
        quest: 'subscribe_smart_enroll',
        icon: 'enroll',
    },
    {
        id: 'scan',
        name: 'SmartScan',
        link: '/smart-enroll/smart-scan/new',
        resource: 'smartEnrollScan',
        tour: { kind: 'drawn', id: 'scan' },
        icon: 'scan',
    },
    {
        id: 'business',
        name: 'SmartBusiness',
        link: '/smart-business/projects',
        resource: 'smartBusinessProjects',
        tour: { kind: 'live', path: '/company/tour' },
        icon: 'business',
    },
    {
        id: 'access',
        name: 'Smart Access',
        link: '/smart-access/projects',
        resource: 'smartAccess',
        tour: { kind: 'live', path: '/sign-in/tour' },
        quest: 'subscribe_smart_access',
        icon: 'access',
    },
    {
        id: 'link',
        name: 'Smart Link',
        link: '/smart-links/projects',
        resource: 'smartLinks',
        tour: { kind: 'drawn', id: 'link' },
        icon: 'link',
    },
    {
        id: 'monitor',
        name: 'SmartMonitor',
        link: '/smart-monitor/status-check',
        resource: 'smartMonitorStatus',
        tour: { kind: 'drawn', id: 'monitor' },
        icon: 'monitor',
    },
    {
        id: 'tools',
        name: 'SmartTools',
        link: '/smart-tools/smart-reduce',
        resource: 'smartTools',
        tour: { kind: 'drawn', id: 'tools' },
        icon: 'tools',
    },
];
