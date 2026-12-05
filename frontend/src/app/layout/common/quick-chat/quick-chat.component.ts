import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { FloatingSupportWidgetComponent } from 'app/modules/support-tickets/floating-support-widget/floating-support-widget.component';

/**
 * Global Support Hub host mounted across all Smart Agent layouts.
 * Renders the modern non-modal Floating Support & Mini-RAG Widget (`<dialog popover="auto">`).
 */
@Component({
    selector: 'quick-chat',
    standalone: true,
    templateUrl: './quick-chat.component.html',
    styleUrls: ['./quick-chat.component.scss'],
    encapsulation: ViewEncapsulation.None,
    exportAs: 'quickChat',
    imports: [FloatingSupportWidgetComponent],
})
export class QuickChatComponent {
    @ViewChild('floatingWidget') floatingWidget?: FloatingSupportWidgetComponent;

    open(): void {
        this.floatingWidget?.openPopover();
    }

    close(): void {
        this.floatingWidget?.closePopover();
    }

    toggle(): void {
        this.floatingWidget?.togglePopover();
    }
}
