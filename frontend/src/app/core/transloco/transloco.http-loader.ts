import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Observable, throwError, of } from 'rxjs';
import { catchError, shareReplay, switchMap, map } from 'rxjs/operators';

/**
 * Deep-merge translation trees so features-*.json cannot replace entire sections
 * (e.g. `postman`) from the main locale file.
 */
function deepMergeTranslations(base: Translation, patch: Translation): Translation {
  const out: Translation = { ...base };
  for (const key of Object.keys(patch)) {
    const pv = patch[key];
    const bv = base[key];
    if (
      pv &&
      typeof pv === 'object' &&
      !Array.isArray(pv) &&
      bv &&
      typeof bv === 'object' &&
      !Array.isArray(bv)
    ) {
      out[key] = deepMergeTranslations(bv as Translation, pv as Translation) as never;
    } else if (pv !== undefined) {
      out[key] = pv as never;
    }
  }
  return out;
}

/**
 * Bell copy for locales whose main file is root-owned (en, es).
 * Other locales can omit the file; a missing patch is ignored.
 */
const mergeAppNotificationPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/app-notifications-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withNotifications) => mergeCedulaBarcodePatch(http, lang, withNotifications)),
    );

/**
 * English and Spanish locale files are root-owned, so barcode copy lands in a patch.
 */
const mergeCedulaBarcodePatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/cedula-barcode-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withBarcode) => mergeSmartScanPatch(http, lang, withBarcode)),
    );

/**
 * Smart Scan library copy. The main locale files are root-owned.
 */
const mergeSmartScanPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/smart-scan-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withSmartScan) => mergeStaffRbacPatch(http, lang, withSmartScan)),
    );

/**
 * Staff RBAC, sub-team budgets, and self-service access request copy (main locale files are root-owned).
 */
const mergeStaffRbacPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/staff-rbac-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withStaffRbac) => mergeKybVerificationPatch(http, lang, withStaffRbac)),
    );

/**
 * Verifik KYB onboarding strip, modal, and Settings Company Verification copy.
 */
const mergeKybVerificationPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/kyb-verification-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withKyb) => mergeSmartAccessBillingPatch(http, lang, withKyb)),
    );

/**
 * SmartAccess billing copy: HumanID billing choice, setup cost card and usage tab.
 */
const mergeSmartAccessBillingPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/smart-access-billing-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withBilling) => mergeSmartAccessSignInPatch(http, lang, withBilling)),
    );

/** SmartAccess sign-in page copy: design choice, its preview and refused sign-ins. */
const mergeSmartAccessSignInPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/smart-access-sign-in-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
      switchMap((withSignIn) => mergeSmartAccessPeoplePatch(http, lang, withSignIn)),
    );

/** SmartAccess lists of people that several projects share. */
const mergeSmartAccessPeoplePatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/smart-access-people-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((patch) => deepMergeTranslations(merged, patch)),
      catchError(() => of(merged)),
    );

/** Optional patch files for AppFeature URL strings (avoids editing root-owned features-*.json). */
const mergeFeatureUrlPatch = (
  http: HttpClient,
  lang: string,
  merged: Translation,
): Observable<Translation> =>
  http
    .get<Translation>(`./i18n/patches/feature-urls-${lang}.json`, {
      responseType: 'json',
      observe: 'body',
    })
    .pipe(
      map((featureUrlPatch) => deepMergeTranslations(merged, featureUrlPatch)),
      catchError(() => of(merged)),
      switchMap((withUrls) => mergeAppNotificationPatch(http, lang, withUrls)),
    );

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private _httpClient = inject(HttpClient);
  private _cache = new Map<string, Observable<Translation>>();

  /**
   * Get translation
   *
   * @param lang
   */
  getTranslation(lang: string): Observable<Translation> {
    // Check if translation is already cached
    if (this._cache.has(lang)) {
      const cached = this._cache.get(lang)!;
      return cached;
    }

    // Load both main translation file and features file, then merge them
    const translation$ = this._httpClient
      .get<Translation>(`./i18n/${lang}.json`, {
        responseType: 'json',
        observe: 'body',
      })
      .pipe(
        // Load features file and merge
        switchMap((mainTranslations) => {
          return this._httpClient
            .get<Translation>(`./i18n/features-${lang}.json`, {
              responseType: 'json',
              observe: 'body',
            })
            .pipe(
              map((featuresTranslations) =>
                deepMergeTranslations(mainTranslations, featuresTranslations),
              ),
              switchMap((mergedTranslations) =>
                mergeFeatureUrlPatch(this._httpClient, lang, mergedTranslations),
              ),
              catchError(() => mergeFeatureUrlPatch(this._httpClient, lang, mainTranslations)),
            );
        }),
        shareReplay(1),
        catchError((error: HttpErrorResponse) => {
          // Remove from cache on error so it can be retried
          this._cache.delete(lang);
          return throwError(() => error);
        }),
      );

    // Cache the observable
    this._cache.set(lang, translation$);
    return translation$;
  }
}
