import { provideHttpClient } from '@angular/common/http';
import {
    ApplicationConfig,
    inject,
    isDevMode,
    provideAppInitializer,
} from '@angular/core';
import { LuxonDateAdapter } from '@angular/material-luxon-adapter';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideFuse } from '@fuse';
import { TranslocoService, provideTransloco } from '@jsverse/transloco';
import { appRoutes } from 'app/app.routes';
import { provideAuth } from 'app/core/auth/auth.provider';
import { provideIcons } from 'app/core/icons/icons.provider';
import { MockApiService } from 'app/mock-api';
import { Settings } from 'luxon';
import { firstValueFrom } from 'rxjs';
import { TranslocoHttpLoader } from './core/transloco/transloco.http-loader';
import {
    resolveInitialLanguage,
    SUPPORTED_APP_LANGS,
} from './core/transloco/initial-language.util';

export const appConfig: ApplicationConfig = {
    providers: [
        provideAnimations(),
        provideHttpClient(),
        provideRouter(
            appRoutes,
            withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })
        ),

        // Material Date Adapter
        {
            provide: DateAdapter,
            useClass: LuxonDateAdapter,
        },
        {
            provide: MAT_DATE_FORMATS,
            useValue: {
                parse: {
                    dateInput: 'D',
                },
                display: {
                    dateInput: 'DDD',
                    monthYearLabel: 'LLL yyyy',
                    dateA11yLabel: 'DD',
                    monthYearA11yLabel: 'LLLL yyyy',
                },
            },
        },

        // Transloco Config
        provideTransloco({
            config: {
                availableLangs: [
                    {
                        id: 'en',
                        label: 'English',
                    },
                    {
                        id: 'es',
                        label: 'Español',
                    },
                    {
                        id: 'zh',
                        label: '中文',
                    },
                    {
                        id: 'ja',
                        label: '日本語',
                    },
                    {
                        id: 'pt',
                        label: 'Português',
                    },
                    {
                        id: 'fr',
                        label: 'Français',
                    },
                    {
                        id: 'ko',
                        label: '한국어',
                    },
                ],
                defaultLang: 'en',
                fallbackLang: 'en',
                reRenderOnLangChange: true,
                prodMode: !isDevMode(),
            },
            loader: TranslocoHttpLoader,
        }),
        provideAppInitializer(() => {
            const translocoService = inject(TranslocoService);
            const dateAdapter = inject(DateAdapter);
            const initialLang = resolveInitialLanguage(
                typeof localStorage !== 'undefined' ? localStorage : null,
                typeof navigator !== 'undefined' ? navigator.languages : null,
                typeof navigator !== 'undefined' ? navigator.language : null,
                SUPPORTED_APP_LANGS,
                translocoService.getDefaultLang() || 'en'
            );

            if (typeof document !== 'undefined' && document.documentElement) {
                document.documentElement.lang = initialLang;
            }

            // Dates and calendars follow the language chosen in the app, not the browser's
            translocoService.langChanges$.subscribe((lang) => {
                Settings.defaultLocale = lang;
                dateAdapter.setLocale(lang);
            });

            translocoService.setActiveLang(initialLang);
            return firstValueFrom(translocoService.load(initialLang));
        }),

        // Fuse
        provideAuth(),
        provideIcons(),
        provideFuse({
            mockApi: {
                delay: 0,
                service: MockApiService,
            },
            fuse: {
                layout: 'compact',
                scheme: 'auto',
                screens: {
                    sm: '600px',
                    md: '960px',
                    lg: '1280px',
                    xl: '1440px',
                },
                theme: 'theme-default',
                themes: [
                    {
                        id: 'theme-default',
                        name: 'Default',
                    },
                ],
            },
        }),
    ],
};
