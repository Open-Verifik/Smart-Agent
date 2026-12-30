import { Routes } from '@angular/router';

export default [
    {
        path: '',
        loadComponent: () =>
            import('./document-templates-list.component').then(
                (m) => m.DocumentTemplatesListComponent
            ),
    },
    {
        path: 'new',
        loadComponent: () =>
            import('./template-version/template-version-page.component').then(
                (m) => m.TemplateVersionPageComponent
            ),
    },
    {
        path: ':id',
        loadComponent: () =>
            import('./template-version/template-version-page.component').then(
                (m) => m.TemplateVersionPageComponent
            ),
    },
] as Routes;
