import { inject } from '@angular/core';
import { Router, type Routes } from '@angular/router';

/** The saved lists live in Postman now. A link to one of them opens that one. */
const toPostman = (list: string) =>
    inject(Router).createUrlTree(['/postman'], { queryParams: { list } });

export default [
    { path: '', pathMatch: 'full', redirectTo: () => toPostman('all') },
    { path: 'new', redirectTo: () => toPostman('all') },
    { path: ':id', redirectTo: ({ params }) => toPostman(params['id']) },
] as Routes;
