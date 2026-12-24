export type DemoId =
    | 'create-collection'
    | 'create-person'
    | 'create-person-with-liveness'
    | 'update-person'
    | 'delete-person'
    | 'search-person'
    | 'search-live-person'
    | 'search-active-user'
    | 'detect-face'
    | 'search-crops'
    | 'face-comparison'
    | 'face-comparison-liveness'
    | 'verify-face'
    | 'liveness'
    | 'document-liveness'
    | 'humanid-create'
    | 'humanid-create-qr'
    | 'humanid-decrypt'
    | 'humanid-preview';

export type DemoSectionId = 'humanId' | 'presence' | 'gallery';

/** Sub-headings inside the face collections section. */
export type DemoGroupId = 'enroll' | 'manage' | 'search' | 'detection';

export type DemoCatalogEntry = {
    id: DemoId;
    routeSlug: string;
    icon: string;
    /** Only the HumanID demos are a sequence: create one, open it, share it, read it. */
    stepNumber?: number;
};

export type DemoSection = {
    id: DemoSectionId;
    demoIds: DemoId[];
};

export type DemoGroup = {
    id: DemoGroupId;
    demoIds: DemoId[];
};

export const HUMAN_AUTHN_DEMO_IDS: DemoId[] = [
    'humanid-create',
    'humanid-decrypt',
    'humanid-create-qr',
    'humanid-preview',
];

/** Demos that search or store enrolled people. HumanID needs none of them, so they come last. */
export const GALLERY_GROUPS: DemoGroup[] = [
    { id: 'enroll', demoIds: ['create-collection', 'create-person', 'create-person-with-liveness'] },
    { id: 'search', demoIds: ['search-person', 'search-live-person', 'search-active-user', 'verify-face'] },
    { id: 'detection', demoIds: ['detect-face', 'search-crops'] },
    { id: 'manage', demoIds: ['update-person', 'delete-person'] },
];

/** Sections in the order the demos page shows them. */
export const DEMO_SECTIONS: DemoSection[] = [
    { id: 'humanId', demoIds: HUMAN_AUTHN_DEMO_IDS },
    {
        id: 'presence',
        demoIds: ['liveness', 'document-liveness', 'face-comparison-liveness', 'face-comparison'],
    },
    { id: 'gallery', demoIds: GALLERY_GROUPS.flatMap((group) => group.demoIds) },
];

const DEMO_ICONS: Record<DemoId, string> = {
    'humanid-create': 'fingerprint',
    'humanid-decrypt': 'lock_open',
    'humanid-create-qr': 'qr_code_2',
    'humanid-preview': 'visibility',
    liveness: 'familiar_face_and_zone',
    'document-liveness': 'id_card',
    'face-comparison-liveness': 'how_to_reg',
    'face-comparison': 'compare',
    'create-collection': 'create_new_folder',
    'create-person': 'person_add',
    'create-person-with-liveness': 'person_check',
    'update-person': 'manage_accounts',
    'delete-person': 'person_remove',
    'search-person': 'person_search',
    'search-live-person': 'frame_person',
    'search-active-user': 'badge',
    'verify-face': 'verified_user',
    'detect-face': 'face',
    'search-crops': 'crop',
};

const stepIndex = (id: DemoId): number | undefined => {
    const i = HUMAN_AUTHN_DEMO_IDS.indexOf(id);
    return i >= 0 ? i + 1 : undefined;
};

export const getDemoCatalogEntry = (id: DemoId): DemoCatalogEntry => ({
    id,
    routeSlug: id,
    icon: DEMO_ICONS[id],
    stepNumber: stepIndex(id),
});

export const getAllDemoEntries = (): DemoCatalogEntry[] =>
    DEMO_SECTIONS.flatMap((section) => section.demoIds).map(getDemoCatalogEntry);

export const demoRoute = (id: DemoId): string => `/smart-enroll/demos/${id}`;

/** Legacy HumanAuthn slug aliases → canonical demo ids */
export const LEGACY_DEMO_REDIRECTS: Record<string, string> = {
    'face-detection': 'detect-face',
    'compare-live': 'face-comparison-liveness',
};
