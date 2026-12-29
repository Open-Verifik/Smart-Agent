import {
    type DemoId,
    demoRoute,
    getDemoCatalogEntry,
} from 'app/modules/smart-enroll/demos/demo-catalog';

export interface Quest {
    titleKey: string;
    descriptionKey: string;
    howToKey: string;
    icon: string;
    link: string;
    /** The API call behind the quest. */
    api?: { method: 'POST' | 'PUT' | 'DELETE'; endpoint: string };
    /** The demo stores faces, or needs one that is stored. */
    needsFaceStorage?: boolean;
}

/** Where Face Storage is turned on. */
export const FACE_STORAGE_LINK = '/settings/data-retention';

const API = 'https://api.verifik.co/v2';

const quest = (
    taskId: string,
    rest: Pick<Quest, 'icon' | 'link' | 'api' | 'needsFaceStorage'>
): Quest => ({
    titleKey: `home.onboarding.tasks.${taskId}`,
    descriptionKey: `home.onboarding.explanations.${taskId}.description`,
    howToKey: `home.onboarding.explanations.${taskId}.requirement`,
    ...rest,
});

const post = (path: string): Quest['api'] => ({ method: 'POST', endpoint: API + path });

/** A demo with the name and description it has on the demos page. */
const demo = (id: DemoId, api: Quest['api'], needsFaceStorage = false): Quest => ({
    titleKey: `smartEnrollDemos.hub.demos.${id}.title`,
    descriptionKey: `smartEnrollDemos.hub.demos.${id}.description`,
    howToKey: 'home.onboarding.explanations.demo.requirement',
    icon: getDemoCatalogEntry(id).icon,
    link: demoRoute(id),
    api,
    needsFaceStorage,
});

/** Every quest, by its task on the server. */
const QUESTS: Record<string, Quest> = {
    test_smartcheck: quest('test_smartcheck', {
        icon: 'terminal',
        link: '/postman',
        api: post('/postman/run'),
    }),
    test_collection_demo: quest('test_collection_demo', {
        icon: 'folder_open',
        link: demoRoute('create-collection'),
        api: post('/face-recognition/collections'),
    }),
    test_add_person_demo: quest('test_add_person_demo', {
        icon: 'person_add',
        link: demoRoute('create-person'),
        api: post('/face-recognition/persons'),
        needsFaceStorage: true,
    }),
    test_search_person_demo: quest('test_search_person_demo', {
        icon: 'search',
        link: demoRoute('search-person'),
        api: post('/face-recognition/search'),
        needsFaceStorage: true,
    }),
    test_liveness_demo: quest('test_liveness_demo', {
        icon: 'face',
        link: demoRoute('liveness'),
        api: post('/face-recognition/liveness'),
    }),
    test_humanauthn_creation: quest('test_humanauthn_creation', {
        icon: 'vpn_key',
        link: demoRoute('humanid-create-qr'),
        api: post('/human-id/encrypt'),
    }),
    test_humanauthn_decryption: quest('test_humanauthn_decryption', {
        icon: 'lock_open',
        link: demoRoute('humanid-decrypt'),
        api: post('/human-id/decrypt'),
    }),
    test_humanauthn_preview: quest('test_humanauthn_preview', {
        icon: 'visibility',
        link: demoRoute('humanid-preview'),
        api: post('/human-id/preview'),
    }),
    test_detect_face_demo: demo('detect-face', post('/face-recognition/detect')),
    test_face_comparison_demo: demo('face-comparison', post('/face-recognition/compare')),
    test_face_comparison_liveness_demo: demo(
        'face-comparison-liveness',
        post('/face-recognition/compare-live')
    ),
    test_document_liveness_demo: demo('document-liveness', post('/document-liveness')),
    test_add_person_liveness_demo: demo(
        'create-person-with-liveness',
        post('/face-recognition/persons/search-live-face'),
        true
    ),
    test_search_live_person_demo: demo(
        'search-live-person',
        post('/face-recognition/search-live-face'),
        true
    ),
    test_search_active_user_demo: demo(
        'search-active-user',
        post('/face-recognition/search-active-user'),
        true
    ),
    test_search_crops_demo: demo('search-crops', post('/face-recognition/search/crops'), true),
    test_verify_face_demo: demo('verify-face', post('/face-recognition/verify'), true),
    test_update_person_demo: demo(
        'update-person',
        { method: 'PUT', endpoint: `${API}/face-recognition/persons/:id` },
        true
    ),
    test_delete_person_demo: demo(
        'delete-person',
        { method: 'DELETE', endpoint: `${API}/face-recognition/persons/:id` },
        true
    ),
    subscribe_smart_access: quest('subscribe_smart_access', {
        icon: 'lock_open',
        link: '/smart-access/projects',
    }),
    subscribe_smart_enroll: quest('subscribe_smart_enroll', {
        icon: 'badge',
        link: '/smart-enroll/projects',
    }),
    add_billing_details: quest('add_billing_details', {
        icon: 'payment',
        link: '/settings/billing-details',
    }),
    complete_kyc: quest('complete_kyc', { icon: 'verified_user', link: '/home' }),
};

/** A task this version doesn't know yet still shows, with a name if there is one. */
export const getQuest = (taskId: string): Quest =>
    QUESTS[taskId] ?? quest(taskId, { icon: 'help', link: '/home' });

const DEMO_TASKS = new Map(
    Object.entries(QUESTS)
        .filter(([, { link }]) => link.startsWith('/smart-enroll/demos/'))
        .map(([taskId, { link }]) => [link, taskId])
        // Two demos create a HumanID, and either one completes the quest.
        .concat([[demoRoute('humanid-create'), 'test_humanauthn_creation']]) as [string, string][]
);

/** The quest that a demo's page belongs to. */
export const questOfDemoPage = (path: string): string | undefined => DEMO_TASKS.get(path);
