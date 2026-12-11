import { Routes } from '@angular/router';
import { staffPermissionGuard } from 'app/core/permissions';

export default [
    {
        path: '',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'zelfCheck' } },
        loadComponent: () =>
            import('./sites/zelfcheck-sites.component').then((m) => m.ZelfCheckSitesComponent),
    },
    {
        path: ':id',
        canActivate: [staffPermissionGuard],
        data: { permission: { resource: 'zelfCheck' } },
        loadComponent: () =>
            import('./site-detail/zelfcheck-site-detail.component').then(
                (m) => m.ZelfCheckSiteDetailComponent,
            ),
    },
] as Routes;
