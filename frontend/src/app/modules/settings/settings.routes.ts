import { inject } from '@angular/core';
import { type RedirectFunction, Router, type Routes } from '@angular/router';
import { SettingsComponent } from './settings.component';

/** The two usage pages are one now. Their old addresses keep what they asked for, like the globe's dates. */
const toUsage =
  (tab?: string): RedirectFunction =>
  ({ queryParams }) =>
    inject(Router).createUrlTree(['/settings/usage'], {
      queryParams: { ...(tab ? { tab } : {}), ...queryParams },
    });

export default [
  // Redirect empty settings path to profile
  { path: '', redirectTo: 'profile', pathMatch: 'full' },
  { path: 'usage-history', redirectTo: toUsage('product'), pathMatch: 'full' },
  { path: 'usage-report', redirectTo: toUsage(), pathMatch: 'full' },
  // All panels use the same component, the :panel param determines which one to show
  { path: ':panel', component: SettingsComponent },
] as Routes;
