import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const SIDEBAR_FOLDER_PATH = path.resolve(__dirname, 'sidebar-folder.component.ts');
const SIDEBAR_HOST_PATH = path.resolve(__dirname, 'sidebar.component.ts');
const ENDPOINT_ACTIONS_PATH = path.resolve(__dirname, 'postman-endpoint-actions.component.ts');
const I18N_DIR = path.resolve(__dirname, '../../../../../public/i18n');

describe('Postman My Folders sidebar UI regression checks', () => {
    it('avoids Fuse-conflicting mat-icon-button and ligature clipping inside compact folder and action controls', () => {
        const folderSrc = fs.readFileSync(SIDEBAR_FOLDER_PATH, 'utf8');
        const sidebarSrc = fs.readFileSync(SIDEBAR_HOST_PATH, 'utf8');
        const actionsSrc = fs.readFileSync(ENDPOINT_ACTIONS_PATH, 'utf8');

        expect(folderSrc).not.toContain('mat-icon-button');
        expect(folderSrc).not.toContain('scale-90');
        expect(folderSrc).toContain('[attr.aria-expanded]="!isFolderCollapsed(node.folder._id)"');
        expect(folderSrc).toContain('postman-folder-chevron');
        expect(folderSrc).toContain("postman.sidebar.folderActions");

        expect(sidebarSrc).not.toContain('[open]="Boolean(');
        expect(actionsSrc).not.toContain('mat-icon-button');
        expect(actionsSrc).toContain('postman-endpoint-actions-trigger');
    });

    it('ships localized postman.sidebar.folderActions across all 7 supported locales', () => {
        for (const lang of ['en', 'es', 'fr', 'pt', 'ko', 'ja', 'zh']) {
            const raw = JSON.parse(fs.readFileSync(path.join(I18N_DIR, `${lang}.json`), 'utf8'));
            const value = raw?.postman?.sidebar?.folderActions;
            expect(typeof value, `Missing folderActions for locale ${lang}`).toBe('string');
            expect(value).toContain('{{name}}');
        }
    });
});
