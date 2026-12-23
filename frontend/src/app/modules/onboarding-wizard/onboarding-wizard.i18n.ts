import { SupportedAppLang, normalizeToSupportedLang } from 'app/core/transloco/initial-language.util';
import {
    OnboardingEndpointCategory,
    OnboardingPrimaryGoal,
    OnboardingRecommendedTierKey,
    OnboardingUserStage,
} from './onboarding-wizard.types';

export interface OnboardingLangOption {
    id: SupportedAppLang;
    code: string;
    label: string;
}

export const ONBOARDING_LANG_OPTIONS: readonly OnboardingLangOption[] = [
    { id: 'en', code: 'EN', label: 'English' },
    { id: 'es', code: 'ES', label: 'Español' },
    { id: 'pt', code: 'PT', label: 'Português' },
    { id: 'fr', code: 'FR', label: 'Français' },
    { id: 'ja', code: 'JA', label: '日本語' },
    { id: 'ko', code: 'KO', label: '한국어' },
    { id: 'zh', code: 'ZH', label: '中文' },
];

export interface OnboardingWizardCopy {
    dialogAriaLabel: string;
    nav: {
        back: string;
        alreadyHaveAccount: string;
        signIn: string;
        switchToLight: string;
        switchToDark: string;
        languageAriaLabel: string;
        stepReports: string;
        stepBuilding: string;
        stepAccount: string;
        stepReady: string;
    };
    step1: {
        kicker: string;
        title: string;
        subtitle: string;
        goals: Record<OnboardingPrimaryGoal, { title: string; desc: string; badge?: string }>;
    };
    reports: {
        kicker: string;
        title: string;
        subtitle: string;
        instantPdfBadge: string;
        includedBadge: string;
        instantBadge: string;
        rowRunt: string;
        rowSimit: string;
        rowLiens: string;
        rowPayPerReport: string;
        continueCta: string;
        companyEscapeCta: string;
    };
    step2: {
        kicker: string;
        title: string;
        subtitle: string;
        stages: Record<OnboardingUserStage, { title: string; desc: string; badge?: string }>;
    };
    step3: {
        kicker: string; // {count}
        title: string;
        subtitle: string;
        searchPlaceholder: string; // {count}
        searchAria: string;
        showTop9: string;
        showAll: string; // {count}
        cta: string;
        footnote: string;
    };
    step4: {
        kicker: string; // {countries}
        title: string; // {countries}
        subtitlePrefix: string;
        subtitleAtLeast: string; // {min} {unit}
        subtitleSuffix: string;
        endpointSingular: string;
        endpointPlural: string;
        categories: Record<OnboardingEndpointCategory, string>;
        searchPlaceholder: string; // {count}
        searchAria: string;
        showingText: string; // {count} {unit}
        showingDocsHint: string;
        quotaSelected: string; // {count}
        quotaPick: string; // {min} {selected}
        docsLabel: string;
        docsTitle: string;
        popularBadge: string;
        emptyState: string; // {query}
        ctaContinue: string; // {count} {unit}
        ctaSelectMore: string; // {remaining} {unit}
        footnote: string;
    };
    step5: {
        kicker: string;
        title: string;
        subtitle: string;
        checksPerMonth: string;
        sliderAria: string;
        perMo: string;
        estMonthlyLabel: string;
        estCostPerMonth: string; // {amount}
        unitCheck: string;
        unitKyc: string;
        unitAuth: string;
        unitRateSuffix: string; // {rate} {unit}
        paygCompare: string; // {amount}
        savePill: string; // {amount} {pct}
        paygNote: string;
        breakdownWithExtra: string; // {tier} {planPrice} {extra}
        breakdownFullyCovered: string; // {tier} {planPrice} {includedChecks}
        ladderLabel: string;
        b2bTitle: string;
        b2bBadgeLow: string;
        b2bBadgeDefault: string;
        b2bDescBefore: string;
        b2bDescStrong: string;
        b2bDescAfter: string;
        b2bChip: string;
        b2bCta: string;
        cta: string;
        footnote: string;
    };
    building: {
        title: string;
        subtitle: string;
        step1: string; // {countries} {count}
        step2: string;
        step3: string;
    };
    reveal: {
        kicker: string;
        title: string;
        subtitle: string;
        recommendedFit: string;
        smartCheckApi: string;
        coreKycStack: string;
        humanIdLiveness: string;
        focusLabel: string;
        pinnedCountriesLabel: string;
        unifiedCreditsLabel: string;
        unifiedCreditsDesc: string;
        zeroFaceLabel: string;
        zeroFaceDesc: string; // {mau}
        pinnedEndpointsLabel: string; // {count}
        sandboxTitle: string;
        sandboxSubtitle: string;
        guestCta: string;
        guestFootnote: string;
        authCta: string;
        authSaving: string;
        authFootnote: string; // {path}
        saveError: string;
        tierSub: Record<OnboardingRecommendedTierKey, string>;
        tierMau: Record<OnboardingRecommendedTierKey, string>;
    };
    createAccount: {
        kicker: string;
        title: string;
        subtitle: string;
        cardEyebrow: string;
        draftSavedBadge: string;
        tileCountriesLabel: string;
        tileCountriesVal: string; // {countries} {count} {unit}
        tileTierLabel: string;
        tilePrivacyLabel: string;
        tilePrivacyVal: string;
        tileEnvLabel: string;
        tileEnvSandbox: string;
        tileEnvUnified: string;
        draftNoteBefore: string;
        draftNoteAfter: string;
        primaryCta: string;
        secondaryCta: string;
        footnote: string;
    };
}

export const ONBOARDING_WIZARD_COPY: Record<SupportedAppLang, OnboardingWizardCopy> = {
    en: {
        dialogAriaLabel: 'Verifik Workspace Onboarding',
        nav: {
            back: '← Back',
            alreadyHaveAccount: 'Already have an account?',
            signIn: 'Sign in',
            switchToLight: 'Switch to Light Mode',
            switchToDark: 'Switch to Dark Mode',
            languageAriaLabel: 'Change language',
            stepReports: 'Reports',
            stepBuilding: 'Setting up…',
            stepAccount: 'Account',
            stepReady: 'Ready',
        },
        step1: {
            kicker: 'Quick 1-minute setup · B2B Platform',
            title: 'What brings you to Verifik today?',
            subtitle: 'We’ll personalize your endpoints, countries, and pricing around your exact workflow.',
            goals: {
                smart_check_api: {
                    title: 'Validate data via SmartCheck APIs',
                    desc: 'National IDs, criminal records, AML & 240+ official registries',
                },
                full_kyc: {
                    title: 'Run Full KYC Onboarding (SmartEnroll)',
                    badge: 'Most Popular',
                    desc: 'Scan Agent OCR, AI Document Liveness & zero-storage HumanID',
                },
                full_kyb: {
                    title: 'Verify Businesses (Full KYB)',
                    desc: 'Company registries, tax IDs & legal representative checks',
                },
                vehicle_api: {
                    title: 'Validate Vehicles via API or Fleet',
                    desc: 'Automate plate, VIN, RUNT, SIMIT & ownership checks',
                },
                vehicle_report_b2c: {
                    title: 'Run a single Vehicle Report right now',
                    badge: 'No Coding',
                    desc: 'Personal car check: fines, accidents & history — instant PDF',
                },
                smart_access_auth: {
                    title: 'Add Passwordless Login (SmartAccess)',
                    desc: 'Passkeys, Magic Links, OTPs & HumanID biometric login',
                },
            },
        },
        reports: {
            kicker: 'Zero code · Ready in 60 seconds',
            title: 'Run instant reports on reports.verifik.co',
            subtitle:
                'Verifik Smart-Agent is built for companies integrating fraud prevention APIs. For one-off personal checks (vehicles, fines, or history) with no setup, use our dedicated Reports portal.',
            instantPdfBadge: 'Instant PDF Report',
            includedBadge: 'Included ✓',
            instantBadge: 'Instant ✓',
            rowRunt: 'Official RUNT & Ownership History',
            rowSimit: 'SIMIT Traffic Fines & Citations',
            rowLiens: 'Liens, Accidents & Theft Records',
            rowPayPerReport: 'Pay per report — no company subscription needed',
            continueCta: 'Continue to reports.verifik.co ↗',
            companyEscapeCta: 'Actually, I represent a company — take me to Verifik APIs',
        },
        step2: {
            kicker: 'Step 2 of 5',
            title: 'Where are you right now?',
            subtitle: 'This helps us decide whether to start you in Free Sandbox Mode or live credits.',
            stages: {
                exploring_sandbox: {
                    badge: '$0.00 Sandbox',
                    title: 'Just experimenting & testing first',
                    desc: 'Try every endpoint in Free Sandbox Mode before spending credits',
                },
                integrating_now: {
                    title: 'Building my integration right now',
                    desc: 'Give me API keys, interactive playground & SDK code snippets',
                },
                production_ready: {
                    title: 'Ready to launch production traffic',
                    desc: 'Looking for clear credit discounts & Auto-Recharge safety',
                },
                enterprise_scale: {
                    title: 'Migrating high-volume / enterprise traffic',
                    desc: '10,000+ monthly checks with volume floors & dedicated support',
                },
            },
        },
        step3: {
            kicker: 'Step 3 of 5 · {count} Countries & Regions',
            title: 'Which countries do you verify in?',
            subtitle:
                'Select one or more — next we’ll show the complete list of Citizen, Vehicle, Company & Legal endpoints available there.',
            searchPlaceholder: 'Search all {count} countries (Colombia, Mexico, Germany, Dominican Republic…)',
            searchAria: 'Search countries',
            showTop9: 'Show top 9 countries ↑',
            showAll: 'Show all {count} countries ↓',
            cta: 'Choose Endpoints →',
            footnote: 'We’ll pin your selected countries in the API Explorer and personalize endpoint discovery.',
        },
        step4: {
            kicker: 'Step 4 of 5 · {countries}',
            title: 'What do you want to validate in {countries}?',
            subtitlePrefix: 'Filter by Citizens, Vehicles, or Companies and pick ',
            subtitleAtLeast: 'at least {min} {unit}',
            subtitleSuffix: '. Click Docs ↗ on any item to preview its documentation in a new tab.',
            endpointSingular: 'endpoint',
            endpointPlural: 'endpoints',
            categories: {
                all: 'All',
                citizens: 'Citizens',
                vehicles: 'Vehicles',
                companies: 'Companies',
                background: 'Background & Legal',
                biometrics: 'Biometrics & OCR',
            },
            searchPlaceholder: 'Search {count} endpoints (cédula, RUNT, SIMIT, RUES, DIAN, AML…)',
            searchAria: 'Search endpoints',
            showingText: 'Showing {count} {unit}',
            showingDocsHint: 'Click Docs ↗ to preview in a new tab.',
            quotaSelected: '✓ {count} selected',
            quotaPick: 'Pick at least {min} ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: 'Open endpoint documentation in a new tab',
            popularBadge: 'Popular',
            emptyState: 'No endpoints match “{query}”. Try clearing the search or switching category.',
            ctaContinue: 'Continue with {count} {unit} →',
            ctaSelectMore: 'Select {remaining} more {unit} to continue',
            footnote: 'We’ll pin your selected endpoints at the top of your API Explorer.',
        },
        step5: {
            kicker: 'Final Step · B2B Volume Check',
            title: 'What monthly volume do you expect?',
            subtitle: 'We’ll calculate your exact Unified Credit rates so there are zero billing surprises.',
            checksPerMonth: 'checks / month',
            sliderAria: 'Expected monthly checks',
            perMo: '/ mo',
            estMonthlyLabel: 'Estimated monthly cost',
            estCostPerMonth: '~{amount} / mo',
            unitCheck: 'check',
            unitKyc: 'KYC',
            unitAuth: 'check',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '{amount} PAYG',
            savePill: 'Save {amount}/mo ({pct}%)',
            paygNote: 'Pay only for what you use — upgrade anytime for up to 67% off',
            breakdownWithExtra:
                '{tier} ({planPrice}/mo = {planPrice} credits) + ~{extra} extra credits · 100% converts to credits',
            breakdownFullyCovered:
                'Fully covered by {tier}’s {planPrice} included monthly credits (~{includedChecks} checks)',
            ladderLabel: 'Global plan per-unit discount ladder',
            b2bTitle: 'Not a company — just running a few personal validations?',
            b2bBadgeLow: 'Recommended for low volume',
            b2bBadgeDefault: 'B2B Platform Notice',
            b2bDescBefore: 'Verifik Smart-Agent is built for ',
            b2bDescStrong: 'companies and developers',
            b2bDescAfter:
                ' preventing fraud and automating KYC/KYB at scale — not for one-off personal lookups. If you only need a single vehicle or background check, we recommend running an instant report instead.',
            b2bChip: 'No coding · No monthly plan',
            b2bCta: 'Go to reports.verifik.co instead ↗',
            cta: 'Build My Personalized Workspace →',
            footnote: 'Saves to your Client profile · Sandbox Mode is always $0.00',
        },
        building: {
            title: 'Personalizing your Verifik workspace…',
            subtitle: 'Tuning your endpoints, countries, and unified credit pricing.',
            step1: 'Pinning {countries} & {count} chosen endpoints',
            step2: 'Enabling Zero-Face-Storage (HumanID) default',
            step3: 'Calculating best Unified Credit rates',
        },
        reveal: {
            kicker: 'Workspace Tailored For You',
            title: 'You’re all set — here’s your pricing',
            subtitle: 'One Global Subscription unlocks every Verifik product using Unified Credits.',
            recommendedFit: 'Recommended Fit',
            smartCheckApi: 'SmartCheck API',
            coreKycStack: 'Core KYC Stack',
            humanIdLiveness: 'HumanID Liveness',
            focusLabel: 'Focus:',
            pinnedCountriesLabel: 'Pinned Countries:',
            unifiedCreditsLabel: 'Unified Credits:',
            unifiedCreditsDesc: 'Monthly plan credits burn first; Top-Up credits stay valid 12 months',
            zeroFaceLabel: 'Zero-Face-Storage (HumanID):',
            zeroFaceDesc: 'Active by default · {mau} · Zero double-billing',
            pinnedEndpointsLabel: 'Pinned Endpoints ({count}):',
            sandboxTitle: 'Start in Free Sandbox Mode ($0.00)',
            sandboxSubtitle:
                'Test every API & KYC flow with instant simulated responses before spending credits.',
            guestCta: 'Continue to Create Account →',
            guestFootnote:
                'Next: verify your identity in ~60s with SmartEnroll — your tailored workspace will be waiting.',
            authCta: 'Enter My Workspace →',
            authSaving: 'Saving your workspace…',
            authFootnote: 'Opens {path} · You can change plans or sandbox mode anytime.',
            saveError: 'We could not save your onboarding preferences right now. Please try again.',
            tierSub: {
                free_plan: '$0/mo · top up anytime',
                smartBasic: '$129/mo · incl. $129 credits',
                smartPlus: '$299/mo · incl. $299 credits',
                smartBusiness: '$649/mo · incl. $649 credits',
                smartEnterprise: '$1,300/mo · incl. $1,300 credits',
            },
            tierMau: {
                free_plan: '50,000 free MAU',
                smartBasic: '50,000 free MAU',
                smartPlus: '50,000 free MAU',
                smartBusiness: '50,000 free MAU',
                smartEnterprise: '50,000 free MAU',
            },
        },
        createAccount: {
            kicker: 'Final Step · ~60 seconds via SmartEnroll',
            title: 'Create your Verifik account',
            subtitle:
                'We’ll verify your identity & create your business account in ~60 seconds using Verifik SmartEnroll — then drop you straight into your pre-configured workspace.',
            cardEyebrow: 'Your Pre-Configured Workspace',
            draftSavedBadge: 'Draft Saved ✓',
            tileCountriesLabel: 'Pinned Countries & APIs',
            tileCountriesVal: '{countries} · {count} {unit}',
            tileTierLabel: 'Recommended Tier',
            tilePrivacyLabel: 'Privacy & Biometrics',
            tilePrivacyVal: 'Zero-Face-Storage (HumanID) active by default',
            tileEnvLabel: 'Starting Environment',
            tileEnvSandbox: 'Free Sandbox Mode ($0.00)',
            tileEnvUnified: 'Unified Credits (Free Sandbox $0.00 available anytime)',
            draftNoteBefore:
                '✓ Your selections are saved automatically — once your account is created, you’ll land straight in ',
            draftNoteAfter: ' without filling this out twice.',
            primaryCta: 'Create My Account with SmartEnroll ↗',
            secondaryCta: 'I already have an account — Sign in',
            footnote: 'Powered by Verifik SmartEnroll · Free Sandbox ($0.00) included with every new account.',
        },
    },

    es: {
        dialogAriaLabel: 'Configuración guiada de Verifik',
        nav: {
            back: '← Atrás',
            alreadyHaveAccount: '¿Ya tienes cuenta?',
            signIn: 'Iniciar sesión',
            switchToLight: 'Cambiar a modo claro',
            switchToDark: 'Cambiar a modo oscuro',
            languageAriaLabel: 'Cambiar idioma',
            stepReports: 'Reportes',
            stepBuilding: 'Configurando…',
            stepAccount: 'Cuenta',
            stepReady: 'Listo',
        },
        step1: {
            kicker: 'Configuración en 1 minuto · Plataforma B2B',
            title: '¿Qué te trae hoy a Verifik?',
            subtitle: 'Personalizaremos tus endpoints, países y tarifas según tu caso de uso exacto.',
            goals: {
                smart_check_api: {
                    title: 'Validar datos con APIs SmartCheck',
                    desc: 'Cédulas, antecedentes, listas AML y más de 240 registros oficiales',
                },
                full_kyc: {
                    title: 'Onboarding KYC completo (SmartEnroll)',
                    badge: 'Más popular',
                    desc: 'OCR con Scan Agent, prueba de vida documental con IA y HumanID sin almacenar rostros',
                },
                full_kyb: {
                    title: 'Verificar empresas (KYB completo)',
                    desc: 'Registros mercantiles, NIT/RFC y validación de representantes legales',
                },
                vehicle_api: {
                    title: 'Validar vehículos por API o flotas',
                    desc: 'Automatiza consultas de placa, VIN, RUNT, SIMIT y propiedad vehicular',
                },
                vehicle_report_b2c: {
                    title: 'Consultar un solo reporte vehicular ahora',
                    badge: 'Sin código',
                    desc: 'Consulta personal de vehículo: multas, accidentes e historial — PDF al instante',
                },
                smart_access_auth: {
                    title: 'Agregar login sin contraseñas (SmartAccess)',
                    desc: 'Passkeys, enlaces mágicos, OTP y acceso biométrico con HumanID',
                },
            },
        },
        reports: {
            kicker: 'Sin código · Listo en 60 segundos',
            title: 'Obtén reportes al instante en reports.verifik.co',
            subtitle:
                'Verifik Smart-Agent está diseñado para empresas que integran APIs de prevención de fraude. Para consultas personales puntuales (vehículos, multas o historial) sin configuración, usa nuestro portal de Reportes.',
            instantPdfBadge: 'Reporte PDF al instante',
            includedBadge: 'Incluido ✓',
            instantBadge: 'Al instante ✓',
            rowRunt: 'Historial oficial RUNT y propietarios',
            rowSimit: 'Multas y comparendos en SIMIT',
            rowLiens: 'Prendas, accidentes y reportes de hurto',
            rowPayPerReport: 'Paga por reporte — sin suscripción empresarial',
            continueCta: 'Continuar a reports.verifik.co ↗',
            companyEscapeCta: 'En realidad represento a una empresa — llévame a las APIs de Verifik',
        },
        step2: {
            kicker: 'Paso 2 de 5',
            title: '¿En qué etapa estás ahora?',
            subtitle: 'Esto nos ayuda a decidir si iniciarte en Modo Sandbox Gratis o con créditos en producción.',
            stages: {
                exploring_sandbox: {
                    badge: 'Sandbox $0.00',
                    title: 'Solo explorando y haciendo pruebas',
                    desc: 'Prueba cada endpoint en Modo Sandbox Gratis antes de gastar créditos',
                },
                integrating_now: {
                    title: 'Construyendo mi integración ahora',
                    desc: 'Dame llaves API, explorador interactivo y ejemplos de código SDK',
                },
                production_ready: {
                    title: 'Listo para lanzar tráfico en producción',
                    desc: 'Busco descuentos claros en créditos y respaldo de recarga automática',
                },
                enterprise_scale: {
                    title: 'Migrando alto volumen / tráfico enterprise',
                    desc: 'Más de 10,000 validaciones al mes con tarifas preferenciales y soporte dedicado',
                },
            },
        },
        step3: {
            kicker: 'Paso 3 de 5 · {count} países y regiones',
            title: '¿En qué países vas a validar?',
            subtitle:
                'Elige uno o varios — a continuación te mostraremos la lista completa de endpoints de Ciudadanos, Vehículos, Empresas y Legales disponibles.',
            searchPlaceholder: 'Busca entre {count} países (Colombia, México, Alemania, República Dominicana…)',
            searchAria: 'Buscar países',
            showTop9: 'Ver los 9 principales ↑',
            showAll: 'Ver los {count} países ↓',
            cta: 'Elegir endpoints →',
            footnote: 'Fijaremos tus países elegidos en el Explorador de APIs y personalizaremos tus endpoints.',
        },
        step4: {
            kicker: 'Paso 4 de 5 · {countries}',
            title: '¿Qué quieres validar en {countries}?',
            subtitlePrefix: 'Filtra por Ciudadanos, Vehículos o Empresas y elige ',
            subtitleAtLeast: 'al menos {min} {unit}',
            subtitleSuffix: '. Haz clic en Docs ↗ en cualquier endpoint para abrir su documentación en una nueva pestaña.',
            endpointSingular: 'endpoint',
            endpointPlural: 'endpoints',
            categories: {
                all: 'Todos',
                citizens: 'Ciudadanos',
                vehicles: 'Vehículos',
                companies: 'Empresas',
                background: 'Antecedentes y Legal',
                biometrics: 'Biometría y OCR',
            },
            searchPlaceholder: 'Buscar en {count} endpoints (cédula, RUNT, SIMIT, RUES, DIAN, AML…)',
            searchAria: 'Buscar endpoints',
            showingText: 'Mostrando {count} {unit}',
            showingDocsHint: 'Haz clic en Docs ↗ para ver la documentación en otra pestaña.',
            quotaSelected: '✓ {count} seleccionados',
            quotaPick: 'Elige al menos {min} ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: 'Abrir documentación del endpoint en una nueva pestaña',
            popularBadge: 'Popular',
            emptyState: 'No hay endpoints que coincidan con “{query}”. Limpia la búsqueda o cambia de categoría.',
            ctaContinue: 'Continuar con {count} {unit} →',
            ctaSelectMore: 'Selecciona {remaining} {unit} más para continuar',
            footnote: 'Fijaremos tus endpoints elegidos en la parte superior del Explorador de APIs.',
        },
        step5: {
            kicker: 'Paso final · Volumen B2B',
            title: '¿Qué volumen mensual esperas?',
            subtitle: 'Calcularemos tus tarifas exactas de Créditos Unificados sin sorpresas de facturación.',
            checksPerMonth: 'validaciones / mes',
            sliderAria: 'Validaciones mensuales esperadas',
            perMo: '/ mes',
            estMonthlyLabel: 'Costo mensual estimado',
            estCostPerMonth: '~{amount} / mes',
            unitCheck: 'consulta',
            unitKyc: 'KYC',
            unitAuth: 'acceso',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '{amount} Pago por uso',
            savePill: 'Ahorras {amount}/mes ({pct}%)',
            paygNote: 'Paga solo lo que usas — sube de plan cuando quieras con hasta 67% de descuento',
            breakdownWithExtra:
                '{tier} ({planPrice}/mes = {planPrice} en créditos) + ~{extra} en recargas · 100% se convierte en créditos',
            breakdownFullyCovered:
                'Cubierto al 100% por los {planPrice} en créditos mensuales de {tier} (~{includedChecks} consultas)',
            ladderLabel: 'Escala de descuentos por plan global',
            b2bTitle: '¿No eres una empresa y solo buscas unas pocas consultas personales?',
            b2bBadgeLow: 'Recomendado para bajo volumen',
            b2bBadgeDefault: 'Aviso de plataforma B2B',
            b2bDescBefore: 'Verifik Smart-Agent está diseñado para ',
            b2bDescStrong: 'empresas y desarrolladores',
            b2bDescAfter:
                ' que previenen fraude y automatizan KYC/KYB a escala — no para consultas personales puntuales. Si solo necesitas un reporte vehicular o de antecedentes, te recomendamos usar nuestro portal instantáneo.',
            b2bChip: 'Sin código · Sin plan mensual',
            b2bCta: 'Ir a reports.verifik.co ↗',
            cta: 'Preparar mi espacio personalizado →',
            footnote: 'Se guarda en tu perfil de cliente · El Modo Sandbox siempre cuesta $0.00',
        },
        building: {
            title: 'Personalizando tu espacio en Verifik…',
            subtitle: 'Ajustando tus endpoints, países y tarifas de créditos unificados.',
            step1: 'Fijando {countries} y {count} endpoints seleccionados',
            step2: 'Activando Zero-Face-Storage (HumanID) por defecto',
            step3: 'Calculando las mejores tarifas de Créditos Unificados',
        },
        reveal: {
            kicker: 'Espacio diseñado para ti',
            title: 'Todo listo — estas son tus tarifas',
            subtitle: 'Una sola Suscripción Global desbloquea todos los productos de Verifik con Créditos Unificados.',
            recommendedFit: 'Plan recomendado',
            smartCheckApi: 'API SmartCheck',
            coreKycStack: 'Stack KYC Core',
            humanIdLiveness: 'HumanID Liveness',
            focusLabel: 'Enfoque:',
            pinnedCountriesLabel: 'Países fijados:',
            unifiedCreditsLabel: 'Créditos Unificados:',
            unifiedCreditsDesc: 'Los créditos del plan mensual se consumen primero; las recargas duran 12 meses',
            zeroFaceLabel: 'Cero Almacenamiento Facial (HumanID):',
            zeroFaceDesc: 'Activo por defecto · {mau} · Sin doble cobro',
            pinnedEndpointsLabel: 'Endpoints fijados ({count}):',
            sandboxTitle: 'Iniciar en Modo Sandbox Gratis ($0.00)',
            sandboxSubtitle:
                'Prueba cada API y flujo KYC con respuestas simuladas al instante antes de gastar créditos.',
            guestCta: 'Continuar para crear cuenta →',
            guestFootnote:
                'Siguiente: verifica tu identidad en ~60 s con SmartEnroll — tu espacio personalizado estará listo.',
            authCta: 'Entrar a mi espacio →',
            authSaving: 'Guardando tu espacio…',
            authFootnote: 'Abre {path} · Puedes cambiar de plan o de modo sandbox cuando quieras.',
            saveError: 'No pudimos guardar tus preferencias en este momento. Intenta de nuevo.',
            tierSub: {
                free_plan: '$0/mes · recarga cuando quieras',
                smartBasic: '$129/mes · incl. $129 en créditos',
                smartPlus: '$299/mes · incl. $299 en créditos',
                smartBusiness: '$649/mes · incl. $649 en créditos',
                smartEnterprise: '$1,300/mes · incl. $1,300 en créditos',
            },
            tierMau: {
                free_plan: '50,000 MAU gratis',
                smartBasic: '50,000 MAU gratis',
                smartPlus: '50,000 MAU gratis',
                smartBusiness: '50,000 MAU gratis',
                smartEnterprise: '50,000 MAU gratis',
            },
        },
        createAccount: {
            kicker: 'Paso final · ~60 segundos con SmartEnroll',
            title: 'Crea tu cuenta de Verifik',
            subtitle:
                'Verificaremos tu identidad y crearemos tu cuenta empresarial en ~60 segundos con Verifik SmartEnroll, para llevarte directo a tu espacio preconfigurado.',
            cardEyebrow: 'Tu espacio preconfigurado',
            draftSavedBadge: 'Borrador guardado ✓',
            tileCountriesLabel: 'Países y APIs fijados',
            tileCountriesVal: '{countries} · {count} {unit}',
            tileTierLabel: 'Plan recomendado',
            tilePrivacyLabel: 'Privacidad y biometría',
            tilePrivacyVal: 'Cero Almacenamiento Facial (HumanID) activo por defecto',
            tileEnvLabel: 'Entorno inicial',
            tileEnvSandbox: 'Modo Sandbox Gratis ($0.00)',
            tileEnvUnified: 'Créditos Unificados (Sandbox Gratis $0.00 disponible siempre)',
            draftNoteBefore:
                '✓ Tus respuestas se guardan automáticamente — al crear tu cuenta entrarás directo a ',
            draftNoteAfter: ' sin volver a llenar este formulario.',
            primaryCta: 'Crear mi cuenta con SmartEnroll ↗',
            secondaryCta: 'Ya tengo una cuenta — Iniciar sesión',
            footnote: 'Impulsado por Verifik SmartEnroll · Sandbox Gratis ($0.00) incluido en toda cuenta nueva.',
        },
    },

    pt: {
        dialogAriaLabel: 'Configuração guiada do Verifik',
        nav: {
            back: '← Voltar',
            alreadyHaveAccount: 'Já tem uma conta?',
            signIn: 'Entrar',
            switchToLight: 'Mudar para modo claro',
            switchToDark: 'Mudar para modo escuro',
            languageAriaLabel: 'Mudar idioma',
            stepReports: 'Relatórios',
            stepBuilding: 'Configurando…',
            stepAccount: 'Conta',
            stepReady: 'Pronto',
        },
        step1: {
            kicker: 'Configuração em 1 minuto · Plataforma B2B',
            title: 'O que traz você à Verifik hoje?',
            subtitle: 'Vamos personalizar seus endpoints, países e preços para o seu fluxo exato.',
            goals: {
                smart_check_api: {
                    title: 'Validar dados via APIs SmartCheck',
                    desc: 'CPF, documentos oficiais, antecedentes, AML e mais de 240 registros',
                },
                full_kyc: {
                    title: 'Onboarding KYC completo (SmartEnroll)',
                    badge: 'Mais popular',
                    desc: 'OCR com Scan Agent, prova de vida documental com IA e HumanID sem armazenar rostos',
                },
                full_kyb: {
                    title: 'Verificar empresas (KYB completo)',
                    desc: 'Consultas de CNPJ, registros societários e representantes legais',
                },
                vehicle_api: {
                    title: 'Validar veículos via API ou frotas',
                    desc: 'Automatize consultas de placa, chassi/VIN, multas e histórico veicular',
                },
                vehicle_report_b2c: {
                    title: 'Gerar um único relatório veicular agora',
                    badge: 'Sem código',
                    desc: 'Consulta pessoal de veículo: multas, sinistros e histórico — PDF na hora',
                },
                smart_access_auth: {
                    title: 'Adicionar login sem senha (SmartAccess)',
                    desc: 'Passkeys, Magic Links, OTPs e login biométrico com HumanID',
                },
            },
        },
        reports: {
            kicker: 'Sem código · Pronto em 60 segundos',
            title: 'Gere relatórios instantâneos em reports.verifik.co',
            subtitle:
                'O Verifik Smart-Agent foi feito para empresas que integram APIs antifraude. Para consultas pessoais avulsas (veículos, multas ou histórico) sem configuração, use nosso portal de Relatórios.',
            instantPdfBadge: 'Relatório PDF na hora',
            includedBadge: 'Incluído ✓',
            instantBadge: 'Na hora ✓',
            rowRunt: 'Histórico oficial e proprietários',
            rowSimit: 'Multas e infrações de trânsito',
            rowLiens: 'Gravames, sinistros e registros de furto',
            rowPayPerReport: 'Pague por relatório — sem assinatura empresarial',
            continueCta: 'Continuar para reports.verifik.co ↗',
            companyEscapeCta: 'Na verdade represento uma empresa — levar às APIs da Verifik',
        },
        step2: {
            kicker: 'Etapa 2 de 5',
            title: 'Em que estágio você está agora?',
            subtitle: 'Isso nos ajuda a definir se iniciamos no Modo Sandbox Grátis ou com créditos reais.',
            stages: {
                exploring_sandbox: {
                    badge: 'Sandbox $0.00',
                    title: 'Apenas testando e explorando',
                    desc: 'Teste todos os endpoints no Modo Sandbox Grátis antes de gastar créditos',
                },
                integrating_now: {
                    title: 'Construindo minha integração agora',
                    desc: 'Quero chaves de API, playground interativo e exemplos de SDK',
                },
                production_ready: {
                    title: 'Pronto para lançar em produção',
                    desc: 'Busco descontos claros em créditos e segurança com recarga automática',
                },
                enterprise_scale: {
                    title: 'Migrando alto volume / tráfego enterprise',
                    desc: 'Mais de 10.000 consultas mensais com tarifas de volume e suporte dedicado',
                },
            },
        },
        step3: {
            kicker: 'Etapa 3 de 5 · {count} países e regiões',
            title: 'Em quais países você realiza validações?',
            subtitle:
                'Selecione um ou mais — em seguida mostraremos a lista completa de endpoints de Cidadãos, Veículos, Empresas e Jurídico disponíveis.',
            searchPlaceholder: 'Buscar entre {count} países (Brasil, Colômbia, México, Alemanha…)',
            searchAria: 'Buscar países',
            showTop9: 'Mostrar top 9 países ↑',
            showAll: 'Mostrar todos os {count} países ↓',
            cta: 'Escolher endpoints →',
            footnote: 'Fixaremos os países escolhidos no Explorador de APIs para agilizar sua integração.',
        },
        step4: {
            kicker: 'Etapa 4 de 5 · {countries}',
            title: 'O que você deseja validar em {countries}?',
            subtitlePrefix: 'Filtre por Cidadãos, Veículos ou Empresas e selecione ',
            subtitleAtLeast: 'pelo menos {min} {unit}',
            subtitleSuffix: '. Clique em Docs ↗ em qualquer item para abrir a documentação em uma nova aba.',
            endpointSingular: 'endpoint',
            endpointPlural: 'endpoints',
            categories: {
                all: 'Todos',
                citizens: 'Cidadãos',
                vehicles: 'Veículos',
                companies: 'Empresas',
                background: 'Antecedentes e Jurídico',
                biometrics: 'Biometria e OCR',
            },
            searchPlaceholder: 'Buscar em {count} endpoints (CPF, CNPJ, RUNT, SIMIT, AML…)',
            searchAria: 'Buscar endpoints',
            showingText: 'Mostrando {count} {unit}',
            showingDocsHint: 'Clique em Docs ↗ para abrir a documentação em nova aba.',
            quotaSelected: '✓ {count} selecionados',
            quotaPick: 'Escolha pelo menos {min} ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: 'Abrir documentação do endpoint em uma nova aba',
            popularBadge: 'Popular',
            emptyState: 'Nenhum endpoint corresponde a “{query}”. Limpe a busca ou troque a categoria.',
            ctaContinue: 'Continuar com {count} {unit} →',
            ctaSelectMore: 'Selecione mais {remaining} {unit} para continuar',
            footnote: 'Fixaremos seus endpoints selecionados no topo do Explorador de APIs.',
        },
        step5: {
            kicker: 'Etapa final · Volume B2B',
            title: 'Qual volume mensal você espera?',
            subtitle: 'Calcularemos suas tarifas exatas de Créditos Unificados sem surpresas na fatura.',
            checksPerMonth: 'validações / mês',
            sliderAria: 'Validações mensais esperadas',
            perMo: '/ mês',
            estMonthlyLabel: 'Custo mensal estimado',
            estCostPerMonth: '~{amount} / mês',
            unitCheck: 'consulta',
            unitKyc: 'KYC',
            unitAuth: 'verificação',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '{amount} Avulso',
            savePill: 'Economize {amount}/mês ({pct}%)',
            paygNote: 'Pague apenas pelo que usar — faça upgrade quando quiser com até 67% de desconto',
            breakdownWithExtra:
                '{tier} ({planPrice}/mês = {planPrice} em créditos) + ~{extra} créditos extras · 100% vira créditos',
            breakdownFullyCovered:
                'Totalmente coberto pelos {planPrice} em créditos mensais do {tier} (~{includedChecks} consultas)',
            ladderLabel: 'Escala de desconto por unidade nos planos globais',
            b2bTitle: 'Não é uma empresa — só precisa de algumas consultas pessoais?',
            b2bBadgeLow: 'Recomendado para baixo volume',
            b2bBadgeDefault: 'Aviso de plataforma B2B',
            b2bDescBefore: 'O Verifik Smart-Agent é feito para ',
            b2bDescStrong: 'empresas e desenvolvedores',
            b2bDescAfter:
                ' que previnem fraudes e automatizam KYC/KYB em escala — não para consultas pessoais avulsas. Para uma consulta única de veículo ou antecedentes, recomendamos nosso portal instantâneo.',
            b2bChip: 'Sem código · Sem mensalidade',
            b2bCta: 'Ir para reports.verifik.co ↗',
            cta: 'Montar meu workspace personalizado →',
            footnote: 'Salvo no seu perfil de cliente · Modo Sandbox é sempre $0.00',
        },
        building: {
            title: 'Personalizando seu workspace Verifik…',
            subtitle: 'Ajustando seus endpoints, países e tarifas de créditos unificados.',
            step1: 'Fixando {countries} e {count} endpoints selecionados',
            step2: 'Ativando Zero-Face-Storage (HumanID) por padrão',
            step3: 'Calculando as melhores tarifas de Créditos Unificados',
        },
        reveal: {
            kicker: 'Workspace sob medida para você',
            title: 'Tudo pronto — confira seus preços',
            subtitle: 'Uma única Assinatura Global libera todos os produtos Verifik com Créditos Unificados.',
            recommendedFit: 'Plano recomendado',
            smartCheckApi: 'API SmartCheck',
            coreKycStack: 'Stack KYC Core',
            humanIdLiveness: 'HumanID Liveness',
            focusLabel: 'Foco:',
            pinnedCountriesLabel: 'Países fixados:',
            unifiedCreditsLabel: 'Créditos Unificados:',
            unifiedCreditsDesc: 'Créditos mensais do plano são usados primeiro; recargas valem por 12 meses',
            zeroFaceLabel: 'Zero Armazenamento Facial (HumanID):',
            zeroFaceDesc: 'Ativo por padrão · {mau} · Sem cobrança dupla',
            pinnedEndpointsLabel: 'Endpoints fixados ({count}):',
            sandboxTitle: 'Iniciar no Modo Sandbox Grátis ($0.00)',
            sandboxSubtitle:
                'Teste cada API e fluxo KYC com respostas simuladas na hora antes de gastar créditos.',
            guestCta: 'Continuar para criar conta →',
            guestFootnote:
                'Próximo passo: verifique sua identidade em ~60s com SmartEnroll — seu workspace estará pronto.',
            authCta: 'Entrar no meu workspace →',
            authSaving: 'Salvando seu workspace…',
            authFootnote: 'Abre {path} · Você pode alterar o plano ou modo sandbox quando quiser.',
            saveError: 'Não foi possível salvar suas preferências agora. Tente novamente.',
            tierSub: {
                free_plan: '$0/mês · recarregue quando quiser',
                smartBasic: '$129/mês · incl. $129 em créditos',
                smartPlus: '$299/mês · incl. $299 em créditos',
                smartBusiness: '$649/mês · incl. $649 em créditos',
                smartEnterprise: '$1,300/mês · incl. $1,300 em créditos',
            },
            tierMau: {
                free_plan: '50.000 MAU grátis',
                smartBasic: '50.000 MAU grátis',
                smartPlus: '50.000 MAU grátis',
                smartBusiness: '50.000 MAU grátis',
                smartEnterprise: '50.000 MAU grátis',
            },
        },
        createAccount: {
            kicker: 'Etapa final · ~60 segundos via SmartEnroll',
            title: 'Crie sua conta Verifik',
            subtitle:
                'Vamos verificar sua identidade e criar sua conta empresarial em ~60 segundos usando o Verifik SmartEnroll — e levar você direto ao seu workspace pré-configurado.',
            cardEyebrow: 'Seu workspace pré-configurado',
            draftSavedBadge: 'Rascunho salvo ✓',
            tileCountriesLabel: 'Países e APIs fixados',
            tileCountriesVal: '{countries} · {count} {unit}',
            tileTierLabel: 'Plano recomendado',
            tilePrivacyLabel: 'Privacidade e biometria',
            tilePrivacyVal: 'Zero Armazenamento Facial (HumanID) ativo por padrão',
            tileEnvLabel: 'Ambiente inicial',
            tileEnvSandbox: 'Modo Sandbox Grátis ($0.00)',
            tileEnvUnified: 'Créditos Unificados (Sandbox Grátis $0.00 sempre disponível)',
            draftNoteBefore:
                '✓ Suas escolhas ficam salvas automaticamente — ao concluir o cadastro você entra direto em ',
            draftNoteAfter: ' sem precisar responder novamente.',
            primaryCta: 'Criar minha conta com SmartEnroll ↗',
            secondaryCta: 'Já tenho uma conta — Entrar',
            footnote: 'Desenvolvido com Verifik SmartEnroll · Sandbox Grátis ($0.00) incluído em toda nova conta.',
        },
    },

    fr: {
        dialogAriaLabel: 'Configuration guidée Verifik',
        nav: {
            back: '← Retour',
            alreadyHaveAccount: 'Déjà un compte ?',
            signIn: 'Se connecter',
            switchToLight: 'Passer en mode clair',
            switchToDark: 'Passer en mode sombre',
            languageAriaLabel: 'Changer de langue',
            stepReports: 'Rapports',
            stepBuilding: 'Configuration…',
            stepAccount: 'Compte',
            stepReady: 'Prêt',
        },
        step1: {
            kicker: 'Configuration en 1 minute · Plateforme B2B',
            title: 'Qu’est-ce qui vous amène sur Verifik ?',
            subtitle: 'Nous personnaliserons vos endpoints, pays et tarifs selon votre cas d’usage.',
            goals: {
                smart_check_api: {
                    title: 'Valider des données via les API SmartCheck',
                    desc: 'Pièces d’identité, casiers judiciaires, AML et 240+ registres officiels',
                },
                full_kyc: {
                    title: 'Parcours KYC complet (SmartEnroll)',
                    badge: 'Le plus populaire',
                    desc: 'OCR Scan Agent, vivacité documentaire IA et HumanID sans stockage facial',
                },
                full_kyb: {
                    title: 'Vérifier des entreprises (KYB complet)',
                    desc: 'Registres du commerce, identifiants fiscaux et dirigeants légaux',
                },
                vehicle_api: {
                    title: 'Valider des véhicules par API ou flotte',
                    desc: 'Automatisez les contrôles plaque, VIN, RUNT, SIMIT et propriété',
                },
                vehicle_report_b2c: {
                    title: 'Obtenir un seul rapport véhicule maintenant',
                    badge: 'Sans code',
                    desc: 'Vérification personnelle : amendes, sinistres et historique — PDF instantané',
                },
                smart_access_auth: {
                    title: 'Ajouter la connexion sans mot de passe (SmartAccess)',
                    desc: 'Passkeys, liens magiques, OTP et connexion biométrique HumanID',
                },
            },
        },
        reports: {
            kicker: 'Zéro code · Prêt en 60 secondes',
            title: 'Obtenez vos rapports instantanés sur reports.verifik.co',
            subtitle:
                'Verifik Smart-Agent est conçu pour les entreprises intégrant des API antifraude. Pour une vérification personnelle ponctuelle sans configuration, utilisez notre portail Reports.',
            instantPdfBadge: 'Rapport PDF instantané',
            includedBadge: 'Inclus ✓',
            instantBadge: 'Instantané ✓',
            rowRunt: 'Historique officiel RUNT et propriétaires',
            rowSimit: 'Amendes et infractions SIMIT',
            rowLiens: 'Gages, accidents et déclarations de vol',
            rowPayPerReport: 'Paiement à l’acte — sans abonnement entreprise',
            continueCta: 'Continuer vers reports.verifik.co ↗',
            companyEscapeCta: 'Je représente une entreprise — accéder aux API Verifik',
        },
        step2: {
            kicker: 'Étape 2 sur 5',
            title: 'Où en êtes-vous aujourd’hui ?',
            subtitle: 'Cela détermine si nous démarrons en Mode Sandbox Gratuit ou en crédits réels.',
            stages: {
                exploring_sandbox: {
                    badge: 'Sandbox 0,00 $',
                    title: 'En phase de découverte et de test',
                    desc: 'Testez chaque endpoint en Mode Sandbox Gratuit avant de dépenser des crédits',
                },
                integrating_now: {
                    title: 'En cours d’intégration technique',
                    desc: 'Donnez-moi mes clés API, le playground interactif et les extraits SDK',
                },
                production_ready: {
                    title: 'Prêt à lancer le trafic en production',
                    desc: 'Je cherche des remises claires et la sécurité de la recharge automatique',
                },
                enterprise_scale: {
                    title: 'Migration haut volume / entreprise',
                    desc: '10 000+ contrôles mensuels avec tarifs dégressifs et support dédié',
                },
            },
        },
        step3: {
            kicker: 'Étape 3 sur 5 · {count} pays et régions',
            title: 'Dans quels pays effectuez-vous vos vérifications ?',
            subtitle:
                'Sélectionnez un ou plusieurs pays — nous afficherons ensuite la liste complète des endpoints disponibles.',
            searchPlaceholder: 'Rechercher parmi {count} pays (France, Colombie, Mexique, Allemagne…)',
            searchAria: 'Rechercher des pays',
            showTop9: 'Afficher le top 9 ↑',
            showAll: 'Afficher les {count} pays ↓',
            cta: 'Choisir les endpoints →',
            footnote: 'Nous épinglerons vos pays dans l’Explorateur API pour accélérer vos tests.',
        },
        step4: {
            kicker: 'Étape 4 sur 5 · {countries}',
            title: 'Que souhaitez-vous valider pour {countries} ?',
            subtitlePrefix: 'Filtrez par Citoyens, Véhicules ou Entreprises et choisissez ',
            subtitleAtLeast: 'au moins {min} {unit}',
            subtitleSuffix: '. Cliquez sur Docs ↗ pour ouvrir la documentation dans un nouvel onglet.',
            endpointSingular: 'endpoint',
            endpointPlural: 'endpoints',
            categories: {
                all: 'Tous',
                citizens: 'Citoyens',
                vehicles: 'Véhicules',
                companies: 'Entreprises',
                background: 'Antécédents et Juridique',
                biometrics: 'Biométrie et OCR',
            },
            searchPlaceholder: 'Rechercher parmi {count} endpoints (identité, RUNT, société, AML…)',
            searchAria: 'Rechercher des endpoints',
            showingText: '{count} {unit} affichés',
            showingDocsHint: 'Cliquez sur Docs ↗ pour prévisualiser dans un nouvel onglet.',
            quotaSelected: '✓ {count} sélectionnés',
            quotaPick: 'Choisissez au moins {min} ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: 'Ouvrir la documentation dans un nouvel onglet',
            popularBadge: 'Populaire',
            emptyState: 'Aucun endpoint ne correspond à « {query} ». Effacez la recherche ou changez de catégorie.',
            ctaContinue: 'Continuer avec {count} {unit} →',
            ctaSelectMore: 'Sélectionnez encore {remaining} {unit} pour continuer',
            footnote: 'Vos endpoints sélectionnés seront épinglés en haut de votre Explorateur API.',
        },
        step5: {
            kicker: 'Dernière étape · Volume B2B',
            title: 'Quel volume mensuel prévoyez-vous ?',
            subtitle: 'Nous calculons vos tarifs exacts de Crédits Unifiés sans aucune surprise.',
            checksPerMonth: 'contrôles / mois',
            sliderAria: 'Volume mensuel estimé',
            perMo: '/ mois',
            estMonthlyLabel: 'Coût mensuel estimé',
            estCostPerMonth: '~{amount} / mois',
            unitCheck: 'contrôle',
            unitKyc: 'KYC',
            unitAuth: 'contrôle',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '{amount} à l’acte',
            savePill: 'Économisez {amount}/mois ({pct}%)',
            paygNote: 'Payez uniquement votre consommation — passez à un forfait pour jusqu’à 67 % de remise',
            breakdownWithExtra:
                '{tier} ({planPrice}/mois = {planPrice} de crédits) + ~{extra} de crédits en plus · 100 % converti en crédits',
            breakdownFullyCovered:
                'Entièrement couvert par les {planPrice} de crédits mensuels de {tier} (~{includedChecks} contrôles)',
            ladderLabel: 'Grille de remises unitaires des offres globales',
            b2bTitle: 'Pas une entreprise — juste quelques vérifications personnelles ?',
            b2bBadgeLow: 'Recommandé pour faible volume',
            b2bBadgeDefault: 'Avis plateforme B2B',
            b2bDescBefore: 'Verifik Smart-Agent s’adresse aux ',
            b2bDescStrong: 'entreprises et développeurs',
            b2bDescAfter:
                ' qui préviennent la fraude et automatisent le KYC/KYB à grande échelle — pas aux recherches personnelles ponctuelles. Pour un rapport unique, utilisez notre portail instantané.',
            b2bChip: 'Sans code · Sans abonnement',
            b2bCta: 'Aller sur reports.verifik.co ↗',
            cta: 'Construire mon espace personnalisé →',
            footnote: 'Enregistré sur votre profil client · Le Mode Sandbox reste toujours à 0,00 $',
        },
        building: {
            title: 'Personnalisation de votre espace Verifik…',
            subtitle: 'Configuration de vos endpoints, pays et tarifs de crédits unifiés.',
            step1: 'Épinglage de {countries} et de {count} endpoints choisis',
            step2: 'Activation par défaut du Zero-Face-Storage (HumanID)',
            step3: 'Calcul des meilleurs tarifs de Crédits Unifiés',
        },
        reveal: {
            kicker: 'Espace adapté à vos besoins',
            title: 'Tout est prêt — voici vos tarifs',
            subtitle: 'Un seul Abonnement Global débloque tous les produits Verifik avec des Crédits Unifiés.',
            recommendedFit: 'Offre recommandée',
            smartCheckApi: 'API SmartCheck',
            coreKycStack: 'Stack KYC Core',
            humanIdLiveness: 'HumanID Liveness',
            focusLabel: 'Priorité :',
            pinnedCountriesLabel: 'Pays épinglés :',
            unifiedCreditsLabel: 'Crédits Unifiés :',
            unifiedCreditsDesc: 'Les crédits du forfait mensuel sont consommés en premier ; les recharges durent 12 mois',
            zeroFaceLabel: 'Zéro Stockage Facial (HumanID) :',
            zeroFaceDesc: 'Actif par défaut · {mau} · Sans double facturation',
            pinnedEndpointsLabel: 'Endpoints épinglés ({count}) :',
            sandboxTitle: 'Démarrer en Mode Sandbox Gratuit ($0.00)',
            sandboxSubtitle:
                'Testez chaque API et parcours KYC avec des réponses simulées avant de dépenser vos crédits.',
            guestCta: 'Continuer pour créer un compte →',
            guestFootnote:
                'Ensuite : vérifiez votre identité en ~60 s avec SmartEnroll — votre espace configuré vous attend.',
            authCta: 'Accéder à mon espace →',
            authSaving: 'Enregistrement de votre espace…',
            authFootnote: 'Ouvre {path} · Changez d’offre ou de mode sandbox à tout moment.',
            saveError: 'Impossible d’enregistrer vos préférences pour le moment. Veuillez réessayer.',
            tierSub: {
                free_plan: '$0/mois · recharge libre',
                smartBasic: '$129/mois · incl. $129 de crédits',
                smartPlus: '$299/mois · incl. $299 de crédits',
                smartBusiness: '$649/mois · incl. $649 de crédits',
                smartEnterprise: '$1,300/mois · incl. $1,300 de crédits',
            },
            tierMau: {
                free_plan: '50 000 MAU gratuits',
                smartBasic: '50 000 MAU gratuits',
                smartPlus: '50 000 MAU gratuits',
                smartBusiness: '50 000 MAU gratuits',
                smartEnterprise: '50 000 MAU gratuits',
            },
        },
        createAccount: {
            kicker: 'Dernière étape · ~60 secondes via SmartEnroll',
            title: 'Créez votre compte Verifik',
            subtitle:
                'Nous vérifions votre identité et créons votre compte entreprise en ~60 secondes avec Verifik SmartEnroll, puis vous ouvrons directement votre espace préconfiguré.',
            cardEyebrow: 'Votre espace préconfiguré',
            draftSavedBadge: 'Brouillon enregistré ✓',
            tileCountriesLabel: 'Pays et API épinglés',
            tileCountriesVal: '{countries} · {count} {unit}',
            tileTierLabel: 'Offre recommandée',
            tilePrivacyLabel: 'Confidentialité et biométrie',
            tilePrivacyVal: 'Zéro Stockage Facial (HumanID) actif par défaut',
            tileEnvLabel: 'Environnement initial',
            tileEnvSandbox: 'Mode Sandbox Gratuit ($0.00)',
            tileEnvUnified: 'Crédits Unifiés (Sandbox Gratuit $0.00 disponible à tout moment)',
            draftNoteBefore:
                '✓ Vos choix sont sauvegardés automatiquement — dès votre compte créé, vous arriverez directement sur ',
            draftNoteAfter: ' sans tout ressaisir.',
            primaryCta: 'Créer mon compte avec SmartEnroll ↗',
            secondaryCta: 'J’ai déjà un compte — Se connecter',
            footnote: 'Propulsé par Verifik SmartEnroll · Sandbox Gratuit ($0.00) inclus pour tout nouveau compte.',
        },
    },

    ja: {
        dialogAriaLabel: 'Verifik ワークスペース初期設定',
        nav: {
            back: '← 戻る',
            alreadyHaveAccount: 'アカウントをお持ちですか？',
            signIn: 'ログイン',
            switchToLight: 'ライトモードに切替',
            switchToDark: 'ダークモードに切替',
            languageAriaLabel: '言語を切り替え',
            stepReports: 'レポート',
            stepBuilding: '設定中…',
            stepAccount: 'アカウント',
            stepReady: '完了',
        },
        step1: {
            kicker: '約1分で完了 · B2Bプラットフォーム',
            title: 'Verifikで何を実現したいですか？',
            subtitle: '業務フローに合わせてAPIエンドポイント・対象国・料金を最適化します。',
            goals: {
                smart_check_api: {
                    title: 'SmartCheck APIでデータ検証',
                    desc: '公的ID・経歴・AML・240以上の公式レジストリ照会',
                },
                full_kyc: {
                    title: 'フルKYCオンボーディング (SmartEnroll)',
                    badge: '一番人気',
                    desc: 'Scan Agent OCR・AI書類ライブネス・顔データ非保存HumanID',
                },
                full_kyb: {
                    title: '法人確認 (フルKYB)',
                    desc: '法人登記・税務ID・代表者チェックを自動化',
                },
                vehicle_api: {
                    title: '車両検証API / フリート管理',
                    desc: 'ナンバープレート・VIN・RUNT・SIMIT・所有者情報を自動照会',
                },
                vehicle_report_b2c: {
                    title: '今すぐ車両レポートを1件だけ取得',
                    badge: 'コード不要',
                    desc: '個人向け車両チェック：違反・事故・履歴を即時PDF出力',
                },
                smart_access_auth: {
                    title: 'パスワードレス認証 (SmartAccess)',
                    desc: 'パスキー・マジックリンク・OTP・HumanID生体ログイン',
                },
            },
        },
        reports: {
            kicker: 'コード不要 · 約60秒で取得',
            title: 'reports.verifik.co で即時レポートを取得',
            subtitle:
                'Verifik Smart-Agentは不正対策APIを導入する法人向けプラットフォームです。設定不要の単発・個人照会には専用レポートポータルをご利用ください。',
            instantPdfBadge: '即時PDFレポート',
            includedBadge: '含む ✓',
            instantBadge: '即時 ✓',
            rowRunt: '公式RUNT・所有者履歴',
            rowSimit: 'SIMIT 交通違反・罰金履歴',
            rowLiens: '抵当権・事故・盗難記録',
            rowPayPerReport: '都度払い — 法人サブスクリプション不要',
            continueCta: 'reports.verifik.co へ進む ↗',
            companyEscapeCta: '法人としてAPI連携を利用したい — Verifik APIへ進む',
        },
        step2: {
            kicker: 'ステップ 2 / 5',
            title: '現在のフェーズを教えてください',
            subtitle: '無料サンドボックスモードか本番クレジット利用かを自動で調整します。',
            stages: {
                exploring_sandbox: {
                    badge: '$0.00 サンドボックス',
                    title: 'まずは試用・検証したい',
                    desc: 'クレジット消費前に無料サンドボックスで全エンドポイントを試せます',
                },
                integrating_now: {
                    title: '今すぐAPI連携を構築中',
                    desc: 'APIキー・対話型プレイグラウンド・SDKコードを提供',
                },
                production_ready: {
                    title: '本番トラフィック投入の準備完了',
                    desc: '明確なクレジット割引と自動チャージで安心運用',
                },
                enterprise_scale: {
                    title: '大規模・エンタープライズ移行',
                    desc: '月間10,000件以上向けボリューム割引と専任サポート',
                },
            },
        },
        step3: {
            kicker: 'ステップ 3 / 5 · {count}カ国・地域',
            title: 'どの国で検証を行いますか？',
            subtitle: '1つ以上選択してください。次に対象国で利用可能な全エンドポイントを表示します。',
            searchPlaceholder: '{count}カ国から検索（コロンビア、メキシコ、日本、ドイツ…）',
            searchAria: '国を検索',
            showTop9: '主要9カ国のみ表示 ↑',
            showAll: '全{count}カ国を表示 ↓',
            cta: 'エンドポイントを選択 →',
            footnote: '選択した国をAPIエクスプローラーにピン留めします。',
        },
        step4: {
            kicker: 'ステップ 4 / 5 · {countries}',
            title: '{countries}で何を検証しますか？',
            subtitlePrefix: 'カテゴリで絞り込み、',
            subtitleAtLeast: '最低 {min} {unit}',
            subtitleSuffix: ' を選択してください。Docs ↗ で新しいタブに仕様書を開けます。',
            endpointSingular: '件のエンドポイント',
            endpointPlural: '件のエンドポイント',
            categories: {
                all: 'すべて',
                citizens: '個人・ID',
                vehicles: '車両',
                companies: '法人',
                background: '経歴・法務',
                biometrics: '生体認証・OCR',
            },
            searchPlaceholder: '{count}件のエンドポイントを検索（ID、RUNT、AML…）',
            searchAria: 'エンドポイントを検索',
            showingText: '{count} {unit} を表示中',
            showingDocsHint: 'Docs ↗ をクリックすると新しいタブで仕様書を確認できます。',
            quotaSelected: '✓ {count}件選択済み',
            quotaPick: '最低{min}件選択 ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: '新しいタブでAPIドキュメントを開く',
            popularBadge: '人気',
            emptyState: '「{query}」に一致するエンドポイントがありません。検索条件を変更してください。',
            ctaContinue: '{count} {unit} で次へ →',
            ctaSelectMore: 'あと {remaining} {unit} 選択してください',
            footnote: '選択したエンドポイントはAPIエクスプローラーの上部にピン留めされます。',
        },
        step5: {
            kicker: '最終ステップ · 月間ボリューム確認',
            title: '月間の想定利用件数はどのくらいですか？',
            subtitle: '統一クレジット（Unified Credits）の正確な単価を自動試算します。',
            checksPerMonth: '件 / 月',
            sliderAria: '月間の想定検証件数',
            perMo: '/ 月',
            estMonthlyLabel: '月間の目安コスト',
            estCostPerMonth: '約 {amount} / 月',
            unitCheck: '件',
            unitKyc: 'KYC',
            unitAuth: '回',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '従量課金 {amount}',
            savePill: '月 {amount} お得 ({pct}%OFF)',
            paygNote: '使った分だけ支払い — いつでもプラン変更で最大67%割引',
            breakdownWithExtra:
                '{tier} ({planPrice}/月 = {planPrice}クレジット) + 追加 約{extra} · 100%クレジット還元',
            breakdownFullyCovered:
                '{tier}の月間付属クレジット {planPrice} で全額カバー（約{includedChecks}件分）',
            ladderLabel: 'グローバルプラン単価割引ステップ',
            b2bTitle: '法人ではなく、個人の単発チェックをご希望ですか？',
            b2bBadgeLow: '少量利用におすすめ',
            b2bBadgeDefault: 'B2Bプラットフォームのご案内',
            b2bDescBefore: 'Verifik Smart-Agentは',
            b2bDescStrong: '企業および開発者',
            b2bDescAfter:
                '向けの不正防止・KYC/KYB自動化プラットフォームです。単発の車両・経歴照会には即時レポートポータルをおすすめします。',
            b2bChip: 'コード不要 · 月額契約なし',
            b2bCta: 'reports.verifik.co を開く ↗',
            cta: '専用ワークスペースを作成 →',
            footnote: 'クライアントプロフィールに保存 · サンドボックスは常に $0.00',
        },
        building: {
            title: 'Verifikワークスペースを最適化しています…',
            subtitle: '対象国・エンドポイント・統一クレジット料金を設定中です。',
            step1: '{countries} と {count} 件のエンドポイントをピン留め中',
            step2: 'Zero-Face-Storage (HumanID) をデフォルト有効化',
            step3: '最適な統一クレジット単価を算出中',
        },
        reveal: {
            kicker: 'あなた向けに最適化済み',
            title: '準備完了 — 推奨プランと単価',
            subtitle: '1つのグローバル契約で全Verifik製品を統一クレジットで利用できます。',
            recommendedFit: 'おすすめプラン',
            smartCheckApi: 'SmartCheck API',
            coreKycStack: 'コアKYCスタック',
            humanIdLiveness: 'HumanIDライブネス',
            focusLabel: '目的:',
            pinnedCountriesLabel: 'ピン留め国:',
            unifiedCreditsLabel: '統一クレジット:',
            unifiedCreditsDesc: '月額プランクレジットを優先消費・追加チャージは12か月有効',
            zeroFaceLabel: '顔データ非保存 (HumanID):',
            zeroFaceDesc: 'デフォルト有効 · {mau} · 二重課金なし',
            pinnedEndpointsLabel: 'ピン留めエンドポイント ({count}):',
            sandboxTitle: '無料サンドボックスモード ($0.00) で開始',
            sandboxSubtitle: 'クレジット消費前に即時シミュレーション応答で全APIとKYCをテストできます。',
            guestCta: 'アカウント作成へ進む →',
            guestFootnote: '次へ：SmartEnrollで約60秒の本人確認を行い、設定済みワークスペースへ入ります。',
            authCta: 'ワークスペースを開く →',
            authSaving: 'ワークスペースを保存中…',
            authFootnote: '{path} を開きます · プランとサンドボックスはいつでも変更可能です。',
            saveError: '設定の保存に失敗しました。もう一度お試しください。',
            tierSub: {
                free_plan: '$0/月 · 都度チャージ',
                smartBasic: '$129/月 · $129クレジット込',
                smartPlus: '$299/月 · $299クレジット込',
                smartBusiness: '$649/月 · $649クレジット込',
                smartEnterprise: '$1,300/月 · $1,300クレジット込',
            },
            tierMau: {
                free_plan: '50,000 無料MAU',
                smartBasic: '50,000 無料MAU',
                smartPlus: '50,000 無料MAU',
                smartBusiness: '50,000 無料MAU',
                smartEnterprise: '50,000 無料MAU',
            },
        },
        createAccount: {
            kicker: '最終ステップ · SmartEnrollで約60秒',
            title: 'Verifikアカウントを作成',
            subtitle:
                'Verifik SmartEnrollで約60秒の本人確認を行い法人アカウントを作成します。完了後すぐに設定済みワークスペースへ移動します。',
            cardEyebrow: '設定済みワークスペース',
            draftSavedBadge: '下書き保存済み ✓',
            tileCountriesLabel: '対象国・API',
            tileCountriesVal: '{countries} · {count} {unit}',
            tileTierLabel: '推奨プラン',
            tilePrivacyLabel: 'プライバシー・生体認証',
            tilePrivacyVal: '顔データ非保存 (HumanID) デフォルト有効',
            tileEnvLabel: '初期環境',
            tileEnvSandbox: '無料サンドボックスモード ($0.00)',
            tileEnvUnified: '統一クレジット（無料サンドボックス $0.00 いつでも利用可）',
            draftNoteBefore: '✓ 選択内容は自動保存されました。アカウント作成後は再入力なしで ',
            draftNoteAfter: ' に直接移動します。',
            primaryCta: 'SmartEnrollでアカウント作成 ↗',
            secondaryCta: 'すでにアカウントをお持ちの方 — ログイン',
            footnote: 'Powered by Verifik SmartEnroll · 全新規アカウントに無料サンドボックス ($0.00) 付帯',
        },
    },

    ko: {
        dialogAriaLabel: 'Verifik 워크스페이스 온보딩',
        nav: {
            back: '← 이전',
            alreadyHaveAccount: '이미 계정이 있나요?',
            signIn: '로그인',
            switchToLight: '라이트 모드로 전환',
            switchToDark: '다크 모드로 전환',
            languageAriaLabel: '언어 변경',
            stepReports: '리포트',
            stepBuilding: '설정 중…',
            stepAccount: '계정',
            stepReady: '완료',
        },
        step1: {
            kicker: '1분 간편 설정 · B2B 플랫폼',
            title: '오늘 Verifik에서 무엇을 구축하시나요?',
            subtitle: '워크플로우에 맞춰 엔드포인트, 국가 및 통합 크레딧 요금을 맞춤 설정해 드립니다.',
            goals: {
                smart_check_api: {
                    title: 'SmartCheck API로 데이터 검증',
                    desc: '신분증, 범죄 경력, AML 및 240개 이상 공식 레지스트리 조회',
                },
                full_kyc: {
                    title: '풀 KYC 온보딩 (SmartEnroll)',
                    badge: '가장 인기',
                    desc: 'Scan Agent OCR, AI 문서 라이브니스 및 얼굴 미저장 HumanID',
                },
                full_kyb: {
                    title: '기업 인증 (풀 KYB)',
                    desc: '법인 등기, 사업자 세무 ID 및 대표자 검증 자동화',
                },
                vehicle_api: {
                    title: '차량 검증 API / 플릿 관리',
                    desc: '번호판, VIN, RUNT, SIMIT 및 소유 이력 조회 자동화',
                },
                vehicle_report_b2c: {
                    title: '지금 단일 차량 리포트 바로 조회',
                    badge: '노코드',
                    desc: '개인 차량 확인: 과태료, 사고 및 이력 — 즉시 PDF 발급',
                },
                smart_access_auth: {
                    title: '비밀번호 없는 로그인 (SmartAccess)',
                    desc: '패스키, 매직 링크, OTP 및 HumanID 생체 인증 로그인',
                },
            },
        },
        reports: {
            kicker: '노코드 · 60초 내 즉시 발급',
            title: 'reports.verifik.co에서 즉시 리포트를 확인하세요',
            subtitle:
                'Verifik Smart-Agent는 사기 방지 API를 연동하는 기업용 플랫폼입니다. 별도 설정 없이 1회성 개인 차량·이력 조회가 필요하다면 전용 리포트 포털을 이용해 주세요.',
            instantPdfBadge: '즉시 PDF 리포트',
            includedBadge: '포함 ✓',
            instantBadge: '즉시 ✓',
            rowRunt: '공식 RUNT 및 소유권 이력',
            rowSimit: 'SIMIT 교통 범칙금 및 위반 내역',
            rowLiens: '저당권, 사고 및 도난 기록',
            rowPayPerReport: '건별 결제 — 기업 구독 불필요',
            continueCta: 'reports.verifik.co로 이동 ↗',
            companyEscapeCta: '기업 담당자입니다 — Verifik API 설정으로 이동',
        },
        step2: {
            kicker: '2 / 5 단계',
            title: '현재 어떤 단계에 계신가요?',
            subtitle: '무료 샌드박스 모드로 시작할지, 실사용 크레딧으로 시작할지 맞춰 드립니다.',
            stages: {
                exploring_sandbox: {
                    badge: '$0.00 샌드박스',
                    title: '먼저 탐색 및 테스트 진행 중',
                    desc: '크레딧 차감 없이 무료 샌드박스 모드에서 모든 엔드포인트 테스트',
                },
                integrating_now: {
                    title: '지금 바로 API 연동 개발 중',
                    desc: 'API 키, 인터랙티브 플레이그라운드 및 SDK 코드 스니펫 제공',
                },
                production_ready: {
                    title: '프로덕션 트래픽 출시 준비 완료',
                    desc: '명확한 크레딧 할인과 자동 충전 안정성 확보',
                },
                enterprise_scale: {
                    title: '대용량 / 엔터프라이즈 트래픽 이전',
                    desc: '월 10,000건 이상 볼륨 단가 및 전담 기술 지원',
                },
            },
        },
        step3: {
            kicker: '3 / 5 단계 · {count}개 국가 및 지역',
            title: '어느 국가에서 검증을 진행하시나요?',
            subtitle: '하나 이상 선택하시면 해당 국가의 전체 시민·차량·기업·법률 엔드포인트를 표시합니다.',
            searchPlaceholder: '{count}개 국가 검색 (콜롬비아, 멕시코, 미국, 독일…)',
            searchAria: '국가 검색',
            showTop9: '주요 9개국만 보기 ↑',
            showAll: '전체 {count}개국 보기 ↓',
            cta: '엔드포인트 선택 →',
            footnote: '선택한 국가를 API 탐색기에 고정해 드립니다.',
        },
        step4: {
            kicker: '4 / 5 단계 · {countries}',
            title: '{countries}에서 무엇을 검증하시나요?',
            subtitlePrefix: '카테고리별로 필터링하고 ',
            subtitleAtLeast: '최소 {min}개 {unit}',
            subtitleSuffix: '를 선택하세요. Docs ↗를 클릭하면 새 탭에서 문서를 확인할 수 있습니다.',
            endpointSingular: '엔드포인트',
            endpointPlural: '엔드포인트',
            categories: {
                all: '전체',
                citizens: '개인·신원',
                vehicles: '차량',
                companies: '기업',
                background: '경력·법률',
                biometrics: '생체인증·OCR',
            },
            searchPlaceholder: '{count}개 엔드포인트 검색 (신분증, RUNT, AML…)',
            searchAria: '엔드포인트 검색',
            showingText: '{count}개 {unit} 표시 중',
            showingDocsHint: 'Docs ↗를 클릭해 새 탭에서 문서를 미리 보세요.',
            quotaSelected: '✓ {count}개 선택됨',
            quotaPick: '최소 {min}개 선택 ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: '새 탭에서 엔드포인트 문서 열기',
            popularBadge: '인기',
            emptyState: '“{query}”와 일치하는 엔드포인트가 없습니다. 검색어를 지우거나 카테고리를 변경해 보세요.',
            ctaContinue: '{count}개 {unit}로 계속 →',
            ctaSelectMore: '계속하려면 {remaining}개 {unit} 더 선택하세요',
            footnote: '선택한 엔드포인트를 API 탐색기 상단에 고정해 드립니다.',
        },
        step5: {
            kicker: '마지막 단계 · B2B 월간 물량 확인',
            title: '월간 예상 검증 건수는 어느 정도인가요?',
            subtitle: '예상 물량에 맞는 정확한 통합 크레딧 단가를 계산해 드립니다.',
            checksPerMonth: '건 / 월',
            sliderAria: '월간 예상 검증 건수',
            perMo: '/ 월',
            estMonthlyLabel: '예상 월간 비용',
            estCostPerMonth: '약 {amount} / 월',
            unitCheck: '건',
            unitKyc: 'KYC',
            unitAuth: '건',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '종량제 {amount}',
            savePill: '월 {amount} 절약 ({pct}%)',
            paygNote: '사용한 만큼만 결제 — 언제든 업그레이드해 최대 67% 할인',
            breakdownWithExtra:
                '{tier} ({planPrice}/월 = {planPrice} 크레딧) + 추가 약 {extra} · 100% 크레딧 전환',
            breakdownFullyCovered:
                '{tier} 월 포함 크레딧 {planPrice}으로 전액 커버 (약 {includedChecks}건)',
            ladderLabel: '글로벌 플랜 건당 할인 단계',
            b2bTitle: '기업이 아니라 개인용 단발 조회가 필요하신가요?',
            b2bBadgeLow: '소량 조회에 추천',
            b2bBadgeDefault: 'B2B 플랫폼 안내',
            b2bDescBefore: 'Verifik Smart-Agent는 ',
            b2bDescStrong: '기업 및 개발자',
            b2bDescAfter:
                '의 사기 방지와 대규모 KYC/KYB 자동화를 위한 플랫폼입니다. 단발성 차량·이력 조회는 즉시 리포트 포털을 이용해 주세요.',
            b2bChip: '노코드 · 월 구독 없음',
            b2bCta: 'reports.verifik.co로 이동 ↗',
            cta: '맞춤 워크스페이스 구성 →',
            footnote: '클라이언트 프로필에 저장됨 · 샌드박스 모드는 항상 $0.00',
        },
        building: {
            title: 'Verifik 워크스페이스를 맞춤 설정하는 중…',
            subtitle: '엔드포인트, 국가 및 통합 크레딧 요금을 구성하고 있습니다.',
            step1: '{countries} 및 선택한 {count}개 엔드포인트 고정 중',
            step2: 'Zero-Face-Storage (HumanID) 기본 활성화',
            step3: '최적 통합 크레딧 단가 계산 중',
        },
        reveal: {
            kicker: '맞춤 워크스페이스 준비 완료',
            title: '설정이 완료되었습니다 — 맞춤 요금 안내',
            subtitle: '하나의 글로벌 구독으로 통합 크레딧을 통해 모든 Verifik 제품을 이용하세요.',
            recommendedFit: '추천 플랜',
            smartCheckApi: 'SmartCheck API',
            coreKycStack: '코어 KYC 스택',
            humanIdLiveness: 'HumanID 라이브니스',
            focusLabel: '주요 목적:',
            pinnedCountriesLabel: '고정 국가:',
            unifiedCreditsLabel: '통합 크레딧:',
            unifiedCreditsDesc: '월간 플랜 크레딧 우선 차감 · 충전 크레딧 12개월 유효',
            zeroFaceLabel: '얼굴 미저장 (HumanID):',
            zeroFaceDesc: '기본 활성화 · {mau} · 중복 과금 없음',
            pinnedEndpointsLabel: '고정 엔드포인트 ({count}):',
            sandboxTitle: '무료 샌드박스 모드($0.00)로 시작하기',
            sandboxSubtitle: '크레딧 사용 전 즉시 시뮬레이션 응답으로 모든 API 및 KYC 흐름을 테스트하세요.',
            guestCta: '계정 생성으로 계속 →',
            guestFootnote: '다음 단계: SmartEnroll로 ~60초 본인 확인 후 맞춤 워크스페이스로 바로 이동합니다.',
            authCta: '워크스페이스 입장 →',
            authSaving: '워크스페이스 저장 중…',
            authFootnote: '{path}로 이동 · 플랜과 샌드박스 모드는 언제든 변경할 수 있습니다.',
            saveError: '설정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.',
            tierSub: {
                free_plan: '$0/월 · 필요 시 충전',
                smartBasic: '$129/월 · $129 크레딧 포함',
                smartPlus: '$299/월 · $299 크레딧 포함',
                smartBusiness: '$649/월 · $649 크레딧 포함',
                smartEnterprise: '$1,300/월 · $1,300 크레딧 포함',
            },
            tierMau: {
                free_plan: '50,000 무료 MAU',
                smartBasic: '50,000 무료 MAU',
                smartPlus: '50,000 무료 MAU',
                smartBusiness: '50,000 무료 MAU',
                smartEnterprise: '50,000 무료 MAU',
            },
        },
        createAccount: {
            kicker: '마지막 단계 · SmartEnroll 약 60초',
            title: 'Verifik 계정 만들기',
            subtitle:
                'Verifik SmartEnroll로 약 60초 만에 본인 인증과 비즈니스 계정 생성을 마치고, 미리 구성된 워크스페이스로 바로 입장하세요.',
            cardEyebrow: '사전 구성된 워크스페이스',
            draftSavedBadge: '임시 저장됨 ✓',
            tileCountriesLabel: '고정 국가 및 API',
            tileCountriesVal: '{countries} · {count}개 {unit}',
            tileTierLabel: '추천 플랜',
            tilePrivacyLabel: '개인정보 및 생체인증',
            tilePrivacyVal: '얼굴 미저장 (HumanID) 기본 활성화',
            tileEnvLabel: '시작 환경',
            tileEnvSandbox: '무료 샌드박스 모드 ($0.00)',
            tileEnvUnified: '통합 크레딧 (무료 샌드박스 $0.00 언제든 사용 가능)',
            draftNoteBefore: '✓ 선택 항목이 자동 저장되었습니다 — 가입이 완료되면 다시 입력할 필요 없이 ',
            draftNoteAfter: ' 화면으로 바로 이동합니다.',
            primaryCta: 'SmartEnroll로 내 계정 만들기 ↗',
            secondaryCta: '이미 계정이 있습니다 — 로그인',
            footnote: 'Verifik SmartEnroll 제공 · 모든 신규 계정에 무료 샌드박스($0.00) 포함',
        },
    },

    zh: {
        dialogAriaLabel: 'Verifik 工作区引导配置',
        nav: {
            back: '← 返回',
            alreadyHaveAccount: '已有账号？',
            signIn: '登录',
            switchToLight: '切换到浅色模式',
            switchToDark: '切换到深色模式',
            languageAriaLabel: '切换语言',
            stepReports: '报告',
            stepBuilding: '正在配置…',
            stepAccount: '账号',
            stepReady: '就绪',
        },
        step1: {
            kicker: '1 分钟快速配置 · B2B 平台',
            title: '您今天计划在 Verifik 上做什么？',
            subtitle: '我们将根据您的具体业务流程，为您定制接口、国家与统一积分定价。',
            goals: {
                smart_check_api: {
                    title: '通过 SmartCheck API 验证数据',
                    desc: '身份证件、背景记录、AML 以及 240+ 官方权威数据源',
                },
                full_kyc: {
                    title: '完整 KYC 身份认证 (SmartEnroll)',
                    badge: '最受欢迎',
                    desc: 'Scan Agent OCR、AI 证件活体检测与零人脸存储 HumanID',
                },
                full_kyb: {
                    title: '企业核验 (完整 KYB)',
                    desc: '工商登记、税务编号与法定代表人核验',
                },
                vehicle_api: {
                    title: '车辆 API / 车队自动化核验',
                    desc: '自动化查询车牌、VIN、RUNT、SIMIT 与所有权信息',
                },
                vehicle_report_b2c: {
                    title: '立即查询单份车辆报告',
                    badge: '无需代码',
                    desc: '个人车辆查询：违章、事故与历史记录 — 即时生成 PDF',
                },
                smart_access_auth: {
                    title: '接入无密码登录 (SmartAccess)',
                    desc: '通行密钥、魔法链接、OTP 与 HumanID 生物识别登录',
                },
            },
        },
        reports: {
            kicker: '零代码 · 60 秒即得结果',
            title: '前往 reports.verifik.co 获取即时报告',
            subtitle:
                'Verifik Smart-Agent 面向集成反欺诈 API 的企业与开发者。如您只需单次个人查询（车辆、违章或历史记录）且无需配置，请使用我们的专属报告门户。',
            instantPdfBadge: '即时 PDF 报告',
            includedBadge: '已包含 ✓',
            instantBadge: '即时 ✓',
            rowRunt: '官方 RUNT 与车主历史记录',
            rowSimit: 'SIMIT 交通违章与罚款记录',
            rowLiens: '抵押、事故与失窃记录',
            rowPayPerReport: '按份付费 — 无需企业月度订阅',
            continueCta: '前往 reports.verifik.co ↗',
            companyEscapeCta: '我代表企业客户 — 前往配置 Verifik API',
        },
        step2: {
            kicker: '第 2 / 5 步',
            title: '您目前处于哪个阶段？',
            subtitle: '我们将据此决定为您默认开启免费沙箱模式还是生产积分模式。',
            stages: {
                exploring_sandbox: {
                    badge: '$0.00 沙箱',
                    title: '先体验和测试功能',
                    desc: '在消耗积分前，通过免费沙箱模式测试每一个接口',
                },
                integrating_now: {
                    title: '正在开发技术集成',
                    desc: '立即获取 API 密钥、交互式调试台与 SDK 代码示例',
                },
                production_ready: {
                    title: '准备上线生产流量',
                    desc: '希望获得透明的积分折扣与自动充值保障',
                },
                enterprise_scale: {
                    title: '迁移高并发 / 企业级流量',
                    desc: '月均 10,000+ 次核验，享阶梯底价与专属技术支持',
                },
            },
        },
        step3: {
            kicker: '第 3 / 5 步 · 覆盖 {count} 个国家与地区',
            title: '您在哪些国家/地区开展核验？',
            subtitle: '可多选 — 下一步将展示对应国家的全部个人、车辆、企业与法律接口。',
            searchPlaceholder: '搜索全部 {count} 个国家（哥伦比亚、墨西哥、德国、多米尼加…）',
            searchAria: '搜索国家',
            showTop9: '收起至热门 9 国 ↑',
            showAll: '查看全部 {count} 个国家 ↓',
            cta: '选择接口 →',
            footnote: '我们将在 API 调试台中为您置顶所选国家。',
        },
        step4: {
            kicker: '第 4 / 5 步 · {countries}',
            title: '您希望在 {countries} 核验哪些数据？',
            subtitlePrefix: '按个人、车辆或企业筛选，并选择 ',
            subtitleAtLeast: '至少 {min} 个{unit}',
            subtitleSuffix: '。点击任意接口旁的 Docs ↗ 可在新标签页查看文档。',
            endpointSingular: '接口',
            endpointPlural: '接口',
            categories: {
                all: '全部',
                citizens: '个人与证件',
                vehicles: '车辆',
                companies: '企业',
                background: '背景与法律',
                biometrics: '生物识别与 OCR',
            },
            searchPlaceholder: '搜索 {count} 个接口（身份证、RUNT、SIMIT、AML…）',
            searchAria: '搜索接口',
            showingText: '当前展示 {count} 个{unit}',
            showingDocsHint: '点击 Docs ↗ 在新标签页预览接口文档。',
            quotaSelected: '✓ 已选 {count} 个',
            quotaPick: '请至少选择 {min} 个 ({selected} / {min})',
            docsLabel: 'Docs ↗',
            docsTitle: '在新标签页打开接口文档',
            popularBadge: '热门',
            emptyState: '没有匹配“{query}”的接口，请清除搜索词或切换分类。',
            ctaContinue: '携带已选 {count} 个{unit}继续 →',
            ctaSelectMore: '还需选择 {remaining} 个{unit}才能继续',
            footnote: '您选择的接口将自动置顶在 API 调试台顶部。',
        },
        step5: {
            kicker: '最后一步 · B2B 月度用量评估',
            title: '您预计每月的核验量是多少？',
            subtitle: '我们将为您精准测算统一积分（Unified Credits）单价，杜绝账单意外。',
            checksPerMonth: '次 / 月',
            sliderAria: '预计月度核验量',
            perMo: '/ 月',
            estMonthlyLabel: '预计月度费用',
            estCostPerMonth: '约 {amount} / 月',
            unitCheck: '次',
            unitKyc: 'KYC',
            unitAuth: '次',
            unitRateSuffix: '{rate} / {unit}',
            paygCompare: '按量 {amount}',
            savePill: '每月省 {amount} ({pct}%)',
            paygNote: '用多少付多少 — 随时升级最高享 67% 折扣',
            breakdownWithExtra:
                '{tier} ({planPrice}/月 = {planPrice} 积分) + 额外约 {extra} 积分 · 100% 转为积分',
            breakdownFullyCovered:
                '由 {tier} 每月包含的 {planPrice} 积分全额覆盖（约 {includedChecks} 次）',
            ladderLabel: '全局套餐单次折扣阶梯',
            b2bTitle: '不是企业用户 — 只是做几次个人查询？',
            b2bBadgeLow: '低用量推荐',
            b2bBadgeDefault: 'B2B 平台提示',
            b2bDescBefore: 'Verifik Smart-Agent 专为',
            b2bDescStrong: '企业和开发者',
            b2bDescAfter:
                '打造，用于规模化反欺诈与 KYC/KYB 自动化，不适用于单次个人查询。如您仅需单份车辆或背景报告，建议使用我们的即时报告门户。',
            b2bChip: '无需代码 · 无需月度套餐',
            b2bCta: '前往 reports.verifik.co ↗',
            cta: '生成我的专属工作区 →',
            footnote: '将保存至您的客户档案 · 沙箱模式永久 $0.00',
        },
        building: {
            title: '正在定制您的 Verifik 工作区…',
            subtitle: '正在配置接口、国家与统一积分定价。',
            step1: '置顶 {countries} 与已选的 {count} 个接口',
            step2: '默认开启零人脸存储 (HumanID)',
            step3: '测算最优统一积分费率',
        },
        reveal: {
            kicker: '已为您量身定制工作区',
            title: '配置完成 — 这是您的专属定价',
            subtitle: '一个全局订阅，使用统一积分即可解锁 Verifik 全部产品。',
            recommendedFit: '推荐方案',
            smartCheckApi: 'SmartCheck API',
            coreKycStack: '核心 KYC 套件',
            humanIdLiveness: 'HumanID 活体检测',
            focusLabel: '核心目标：',
            pinnedCountriesLabel: '已置顶国家：',
            unifiedCreditsLabel: '统一积分：',
            unifiedCreditsDesc: '月度套餐积分优先抵扣；充值积分 12 个月有效',
            zeroFaceLabel: '零人脸存储 (HumanID)：',
            zeroFaceDesc: '默认开启 · {mau} · 绝无重复计费',
            pinnedEndpointsLabel: '已置顶接口 ({count})：',
            sandboxTitle: '以免费沙箱模式 ($0.00) 开始',
            sandboxSubtitle: '在消耗积分前，通过即时模拟响应测试所有 API 与 KYC 流程。',
            guestCta: '继续创建账号 →',
            guestFootnote: '下一步：使用 SmartEnroll 在约 60 秒内完成认证，直接进入已配置的工作区。',
            authCta: '进入我的工作区 →',
            authSaving: '正在保存工作区…',
            authFootnote: '将打开 {path} · 您可随时切换套餐或沙箱模式。',
            saveError: '暂时无法保存您的引导配置，请稍后重试。',
            tierSub: {
                free_plan: '$0/月 · 随时充值',
                smartBasic: '$129/月 · 含 $129 积分',
                smartPlus: '$299/月 · 含 $299 积分',
                smartBusiness: '$649/月 · 含 $649 积分',
                smartEnterprise: '$1,300/月 · 含 $1,300 积分',
            },
            tierMau: {
                free_plan: '50,000 免费 MAU',
                smartBasic: '50,000 免费 MAU',
                smartPlus: '50,000 免费 MAU',
                smartBusiness: '50,000 免费 MAU',
                smartEnterprise: '50,000 免费 MAU',
            },
        },
        createAccount: {
            kicker: '最后一步 · SmartEnroll 约 60 秒完成',
            title: '创建您的 Verifik 账号',
            subtitle:
                '我们将通过 Verifik SmartEnroll 在约 60 秒内完成身份验证并创建您的企业账号，随后直接带您进入预配置工作区。',
            cardEyebrow: '您的预配置工作区',
            draftSavedBadge: '草稿已保存 ✓',
            tileCountriesLabel: '已置顶国家与 API',
            tileCountriesVal: '{countries} · {count} 个{unit}',
            tileTierLabel: '推荐方案',
            tilePrivacyLabel: '隐私与生物识别',
            tilePrivacyVal: '默认开启零人脸存储 (HumanID)',
            tileEnvLabel: '初始环境',
            tileEnvSandbox: '免费沙箱模式 ($0.00)',
            tileEnvUnified: '统一积分（随时可用 $0.00 免费沙箱）',
            draftNoteBefore: '✓ 您的配置已自动保存 — 创建账号后将直接进入 ',
            draftNoteAfter: '，无需重复填写。',
            primaryCta: '使用 SmartEnroll 创建账号 ↗',
            secondaryCta: '我已有账号 — 登录',
            footnote: '由 Verifik SmartEnroll 驱动 · 所有新账号均包含 $0.00 免费沙箱',
        },
    },
};

export function getOnboardingCopy(lang: string | null | undefined): OnboardingWizardCopy {
    const normalized = normalizeToSupportedLang(lang) as SupportedAppLang | null;
    return ONBOARDING_WIZARD_COPY[normalized ?? 'en'];
}

export function formatOnboardingCopy(
    template: string,
    vars: Record<string, string | number>
): string {
    return template.replace(/\{(\w+)\}/g, (_, key: string) =>
        key in vars ? String(vars[key]) : `{${key}}`
    );
}
