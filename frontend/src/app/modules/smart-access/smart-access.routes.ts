import { Routes } from '@angular/router';
import { staffPermissionGuard } from 'app/core/permissions';

export default [
    { path: '', redirectTo: 'projects', pathMatch: 'full' },
    {
        path: 'plans',
        redirectTo: '/subscription-plans',
        pathMatch: 'full',
    },
    {
        path: 'projects',
        loadChildren: () => import('./projects/smart-access-projects.routes').then((m) => m.default),
    },
] as Routes;
