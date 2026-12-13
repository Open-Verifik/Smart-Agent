import { Routes } from '@angular/router';
import { staffPermissionGuard } from 'app/core/permissions';

export default [
    { path: '', redirectTo: 'demos', pathMatch: 'full' },
    {
        path: 'plans',
        redirectTo: '/subscription-plans',
        pathMatch: 'full',
    },
    {
        path: 'projects',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'humanAuthn' } },
        loadChildren: () =>
            import('./projects/human-authn-projects.routes').then((m) => m.default),
    },
    {
        path: 'api',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'humanAuthn' } },
        loadComponent: () =>
            import('./api/human-authn-api.component').then((m) => m.HumanAuthnApiComponent),
    },
    {
        path: 'demos',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'humanAuthn' } },
        loadComponent: () =>
            import('./demos/human-authn-demos-hub.component').then(
                (m) => m.HumanAuthnDemosHubComponent
            ),
    },
    {
        path: 'history',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'humanAuthn' } },
        loadComponent: () =>
            import('./history/human-authn-history.component').then(
                (m) => m.HumanAuthnHistoryComponent
            ),
    },
] as Routes;
