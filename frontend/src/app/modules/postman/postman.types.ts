import { environment } from 'environments/environment';

/** Supported locale keys for `AppFeature.docs`. */
export type EndpointDocLocale = 'en' | 'es' | 'fr' | 'pt' | 'ko' | 'ja' | 'zh';

export interface EndpointDocHeaderRow {
    name: string;
    value: string;
    description?: string;
}

export interface EndpointDocParamRow {
    field: string;
    description: string;
    dateFormat?: string;
    allowFutureDate?: boolean;
    maxDate?: string;
}

export interface EndpointDocRequestExample {
    /** Tab identifier from the source MDX (e.g. "node", "python", "curl"). */
    lang: string;
    /** Human-readable tab label (e.g. "Node.js"). */
    label: string;
    /** Highlight.js language tag (e.g. "javascript", "python", "bash"). */
    language?: string;
    code: string;
}

export interface EndpointDocResponse {
    /** HTTP status code as string ("200", "404", "409"). */
    status: string;
    label?: string;
    body: string;
}

export interface EndpointDocLang {
    /** MDX frontmatter title — used for Postman header/sidebar when present. */
    title?: string;
    /** MDX frontmatter description — short subtitle under the endpoint title. */
    description?: string;
    overview?: string;
    headers?: EndpointDocHeaderRow[];
    params?: EndpointDocParamRow[];
    requestExamples?: EndpointDocRequestExample[];
    responses?: EndpointDocResponse[];
    notes?: string[];
}

export type EndpointDocs = Partial<Record<EndpointDocLocale, EndpointDocLang>>;

/** Lean folder row from GET /v2/postman/layout or /v2/postman/folders */
export interface PostmanFolderDto {
    _id: string;
    client?: string;
    parentFolder?: string | null;
    name: string;
    description?: string;
    sortOrder?: number;
    isSystem?: boolean;
}

/** Lean endpoint row from GET /v2/postman/layout or /v2/postman/endpoints */
export interface PostmanEndpointRowDto {
    _id: string;
    client?: string;
    folder?: string | null;
    appFeatureCode: string;
    displayName?: string;
    description?: string;
    isFavorite?: boolean;
    sortOrder?: number;
}

export interface PostmanLayoutData {
    workspace: unknown | null;
    folders: PostmanFolderDto[];
    endpoints: PostmanEndpointRowDto[];
}

export interface PostmanLayoutResponse {
    data: PostmanLayoutData;
}

/** Nested folder + endpoints for sidebar tree */
export interface SidebarFolderNode {
    folder: PostmanFolderDto;
    children: SidebarFolderNode[];
    endpoints: ApiEndpoint[];
}

/** AppFeature dependency slice used for Postman request validation (parity with Smart Batch). */
export interface PostmanDependencyMeta {
    field: string;
    type?: string;
    required?: boolean;
    enum?: string[] | null;
    description?: string;
    dependencyGroup?: string;
    requiredWhen?: { field: string; in?: string[] };
    dateFormat?: string;
    allowFutureDate?: boolean;
    maxDate?: string;
}

export interface ApiEndpoint {
    id: string;
    label: string;
    /** Spanish catalog name from AppFeature.nameES. Used when locale is es and docs.es.title is missing. */
    nameES?: string;
    code?: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    url: string;
    description?: string;
    headers?: { key: string; value: string }[];
    params?: {
        key: string;
        value: string;
        type: string;
        required: boolean;
        description?: string;
        /** Allowed values from app-features `dependencies[].enum` (GET query params). */
        enum?: string[];
        dependencyGroup?: string;
        requiredWhen?: { field: string; in?: string[] };
        dateFormat?: string;
        allowFutureDate?: boolean;
        maxDate?: string;
        /** Identifies a Verifik-managed system param (e.g. `'includeCost'`). */
        system?: 'includeCost';
        /** When true the key input is rendered as read-only in the Params tab. */
        readonlyKey?: boolean;
    }[];
    body?: any;
    category?: string;
    country?: string;
    /** Check List domains resolved from AppFeature (`people`, `vehicles`, `businesses`). */
    checkListDomains?: Array<'people' | 'vehicles' | 'businesses'>;
    documentationUrl?: string;
    estimatedCost?: number;
    /** Upper bound when Dynamic Query may escalate pricing (e.g. Colombia cédula). */
    estimatedPremiumCost?: number;
    dynamicQueryPricing?: { premiumFeatureCode: string };
    /** Persisted Postman endpoint id when layout row exists */
    postmanEndpointId?: string;
    /** Target folder _id string, or null for Library */
    postmanFolderId?: string | null;
    layoutSortOrder?: number;
    layoutDisplayName?: string;
    isFavorite?: boolean;
    /** Rich, localized documentation served by `AppFeature.docs` (seeded from Docusaurus MDX). */
    docs?: EndpointDocs;
    /** Copy of app-feature `dependencies` for grouped / conditional / date validation (GET + POST). */
    dependencies?: PostmanDependencyMeta[];
    /**
     * AppFeature.requiresClientFeature: catalog visibility is not enough.
     * The client needs an explicit ClientFeature grant (subscription + Verifik approval).
     */
    requiresClientFeature?: boolean;
    /** True when the signed-in client already has that grant. Omitted on public catalogs. */
    clientHasAccess?: boolean;
    /**
     * Explorer-only staging for Mexico license triple-input endpoints (CURP vs license number).
     * Only the active group's value is synced onto `documentNumber` for send/validation.
     */
    mexicoLicenseUi?: {
        curpDocumentNumber: string;
        cedulaDocumentNumber: string;
    };
}

/** Single param row with stable index for templates (e.g. removeParam). */
export type PostmanParamRowRef = {
    index: number;
    param: NonNullable<ApiEndpoint['params']>[number];
};

export type PostmanXorParamLayout =
    | { kind: 'flat'; allRows: PostmanParamRowRef[] }
    | {
          kind: 'xor';
          nameRows: PostmanParamRowRef[];
          documentRows: PostmanParamRowRef[];
          serialRows: PostmanParamRowRef[];
          otherRows: PostmanParamRowRef[];
      }
    | {
          kind: 'mexicoLicenseTriple';
          curpRows: PostmanParamRowRef[];
          cedulaRows: PostmanParamRowRef[];
          nameRows: PostmanParamRowRef[];
          otherRows: PostmanParamRowRef[];
      };

export const API_ENDPOINTS: ApiEndpoint[] = [
    {
        id: 'auth-email',
        label: 'API Key Access via Email',
        code: 'feature_email_login',
        category: 'AUTHENTICATION',
        country: 'world',
        method: 'POST',
        url: `${environment.apiUrl}/v2/projects/email-login`,
        headers: [{ key: 'Accept', value: 'application/json' }],
        params: [
            {
                key: 'email',
                value: '',
                type: 'string',
                required: true,
                description: 'Client email to receive the OTP.',
            },
        ],
    },
    {
        id: 'biometrics-liveness',
        label: 'Liveness Detection',
        code: 'face_recognition_liveness',
        category: 'BIOMETRICS_APIS',
        country: 'world',
        method: 'POST',
        url: `${environment.apiUrl}/v2/face-recognition/liveness`,
        headers: [
            { key: 'Content-Type', value: 'application/json' },
            { key: 'Authorization', value: 'Bearer <token>' },
        ],
        body: {
            os: 'DESKTOP',
            image: '',
            liveness_min_score: 0.6,
        },
    },
    {
        id: 'identity-colombia',
        label: 'Colombian Citizen',
        code: 'colombia_api_identity_lookup',
        category: 'IDENTITY_VALIDATION',
        country: 'Colombia',
        method: 'GET',
        url: `${environment.apiUrl}/v2/co/cedula`,
        headers: [
            { key: 'Accept', value: 'application/json' },
            { key: 'Authorization', value: 'Bearer <token>' },
        ],
        params: [
            {
                key: 'documentType',
                value: 'CC',
                type: 'string',
                required: true,
                description: 'One of CC, CE, PPT, NIT, PEP.',
                enum: ['CC', 'CE', 'PPT', 'NIT', 'PEP'],
            },
            {
                key: 'documentNumber',
                value: '',
                type: 'string',
                required: true,
                description: 'Document number.',
            },
        ],
        documentationUrl: 'docs/identity-validation/colombia/colombian-citizen.md',
    },
];
