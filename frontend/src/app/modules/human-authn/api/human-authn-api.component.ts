import { Component } from '@angular/core';
import { PostmanComponent } from 'app/modules/postman/postman.component';

@Component({
    selector: 'app-human-authn-api',
    standalone: true,
    imports: [PostmanComponent],
    template: `<app-postman explorerMode="human-id" class="flex min-h-0 min-w-0 flex-1"></app-postman>`,
    styles: [
        `
            :host {
                display: flex;
                flex: 1 1 auto;
                width: 100%;
                min-width: 0;
                min-height: 0;
                height: 100%;
            }
        `,
    ],
})
export class HumanAuthnApiComponent {}
