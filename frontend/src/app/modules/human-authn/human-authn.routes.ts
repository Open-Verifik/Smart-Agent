import { Routes } from '@angular/router';

export default [
    {
        path: 'projects/:projectId/setup/:step',
        redirectTo: '/smart-enroll/projects/:projectId/setup/:step',
        pathMatch: 'full',
    },
    {
        path: 'projects/:projectId/setup',
        redirectTo: '/smart-enroll/projects/:projectId/setup',
        pathMatch: 'full',
    },
    {
        path: 'projects/:projectId/records',
        redirectTo: '/smart-enroll/projects/:projectId/records',
        pathMatch: 'full',
    },
    {
        path: 'projects/:projectId',
        redirectTo: '/smart-enroll/projects/:projectId',
        pathMatch: 'full',
    },
    {
        path: 'projects',
        redirectTo: '/smart-enroll/projects',
        pathMatch: 'full',
    },
    {
        path: 'api',
        redirectTo: '/smart-enroll/api',
        pathMatch: 'full',
    },
    {
        path: 'demos',
        redirectTo: '/smart-enroll/demos',
        pathMatch: 'full',
    },
    {
        path: 'history',
        redirectTo: '/smart-enroll/usage-history',
        pathMatch: 'full',
    },
    {
        path: '',
        redirectTo: '/smart-enroll/projects',
        pathMatch: 'full',
    },
    {
        path: '**',
        redirectTo: '/smart-enroll/projects',
    },
] as Routes;
