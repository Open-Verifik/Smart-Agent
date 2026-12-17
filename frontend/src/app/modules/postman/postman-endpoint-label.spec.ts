import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const LABEL_PATH = path.resolve(__dirname, 'postman-endpoint-label.component.ts');
const ACTIONS_PATH = path.resolve(__dirname, 'sidebar/postman-endpoint-actions.component.ts');
const SIDEBAR_PATH = path.resolve(__dirname, 'sidebar/sidebar.component.ts');
const REQUEST_EDITOR_PATH = path.resolve(__dirname, 'request-editor/request-editor.component.ts');

describe('Postman endpoint tooltip & required parameter UI regression checks (#1206, #1216)', () => {
    it('positions endpoint tooltips to the right with pointer-events none and scroll/click/mouseleave dismissal (#1206)', () => {
        const labelSrc = fs.readFileSync(LABEL_PATH, 'utf8');
        const actionsSrc = fs.readFileSync(ACTIONS_PATH, 'utf8');
        const sidebarSrc = fs.readFileSync(SIDEBAR_PATH, 'utf8');

        expect(labelSrc).toContain("tooltipPosition = input<TooltipPosition>('right')");
        expect(labelSrc).toContain('pointer-events: none !important');
        expect(labelSrc).toContain('.dark .mat-mdc-tooltip.postman-endpoint-tooltip .mdc-tooltip__surface');
        expect(labelSrc).toContain('(mouseleave)="dismissTooltip()"');
        expect(labelSrc).toContain('(click)="dismissTooltip()"');
        expect(labelSrc).toContain('(focusout)="dismissTooltip()"');
        expect(labelSrc).toContain("addEventListener('scroll'");
        expect(labelSrc).toContain("removeEventListener('scroll'");
        expect(labelSrc).toContain('matTooltipClass="postman-endpoint-tooltip"');

        expect(actionsSrc).toContain('matTooltipPosition="right"');
        expect(actionsSrc).not.toContain('matTooltipPosition="above"');
        expect(actionsSrc).toContain('matTooltipClass="postman-endpoint-tooltip"');

        expect(sidebarSrc).toContain('matTooltipPosition="right"');
        expect(sidebarSrc).toContain('matTooltipClass="postman-endpoint-tooltip"');
    });

    it('hides delete trash icon for standalone required parameters and guards removeParam (#1216)', () => {
        const editorSrc = fs.readFileSync(REQUEST_EDITOR_PATH, 'utf8');

        expect(editorSrc).toContain('@if (canDeleteParamRow(isReq, xOrOptionRow, mexicoLicenseMode))');
        expect(editorSrc).toContain('postman-param-row-spacer');
        expect(editorSrc).toContain('if (target && isParamRequiredInPostmanUi(ep, target, null))');
    });
});
