import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, inject } from '@angular/core';
import { QuickChatService } from 'app/layout/common/quick-chat/quick-chat.service';

const LEGACY_WIDGET_SCRIPT_ID = 'veri-widget-script';

/**
 * Legacy compatibility facade for the retired external `veri-widget.js` iframe.
 * Delegates all support trigger calls to the native Angular Floating Support & Mini-RAG hub.
 */
@Injectable({
    providedIn: 'root',
})
export class SupportWidgetService {
    private readonly _quickChatService = inject(QuickChatService);
    private _mounted = false;

    constructor(@Inject(DOCUMENT) private _document: Document) {}

    get isMounted(): boolean {
        return this._mounted;
    }

    toggle = (): void => {
        this._cleanupLegacyIframe();
        this._quickChatService.requestOpenPanel({ tab: 'ask' });
        this._mounted = true;
    };

    mount(): void {
        this._cleanupLegacyIframe();
        this._mounted = true;
    }

    destroy(): void {
        this._cleanupLegacyIframe();
        this._mounted = false;
    }

    private _cleanupLegacyIframe(): void {
        this._document.getElementById(LEGACY_WIDGET_SCRIPT_ID)?.remove();
        this._document.querySelector('iframe[title="Veri — Verifik AI"]')?.remove();
    }
}
