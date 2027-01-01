/** Copied from the hosted pages (web-sdk `auth/verify-company`). Change both together, so the preview stays true. */
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type PaperKind = 'address' | 'bank' | 'deed' | 'tax';

/** A drawn example of a paper: a sketch of what to look for, never a copy of a real one. */
@Component({
    selector: 'paper-art',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: [
        ':host { display: block; flex: none; } svg { display: block; width: 100%; overflow: visible; font-family: inherit; font-weight: 700; } .soft { stroke: #d3d8e6; stroke-width: 6; stroke-linecap: round; } .ink { stroke: #26313f; stroke-width: 9; stroke-linecap: round; }',
    ],
    template: `
        <svg viewBox="0 0 224 292" fill="none" aria-hidden="true">
            <rect x="7" y="8" width="216" height="284" rx="4" fill="#0c0a08" opacity=".14" />
            <rect width="216" height="284" rx="4" fill="#fff" stroke="#c6ccdc" />
            @switch (kind) {
                @case ('tax') {
                    <svg:path class="ink" d="M22 28h96M22 62h130" />
                    <svg:text x="20" y="107" font-size="17" fill="#26313f">ABC000000X00</svg:text>
                    <svg:path class="soft" d="M21 136h176M21 152h150M21 168h168" />
                    <svg:path class="ink" d="M22 193h88" />
                    <svg:path d="M160 226h36v36h-36z" fill="#26313f" />
                    <svg:path d="M166 232h9v9h-9zM181 232h9v9h-9zM166 247h9v9h-9z" fill="#fff" />
                }
                @case ('address') {
                    <svg:rect width="216" height="46" rx="4" fill="#e6e0d2" />
                    <svg:path class="ink" d="M22 23h96M22 70h130M22 100h108M22 144h72" />
                    <svg:path class="soft" d="M21 178h176M21 194h176M21 210h110" />
                    <svg:path
                        fill="#b8a98a"
                        d="M22 242h14v20H22zM44 228h14v34H44zM66 236h14v26H66zM88 222h14v40H88zM110 232h14v30h-14zM132 240h14v22h-14zM154 226h14v36h-14zM176 234h14v28h-14z"
                    />
                }
                @case ('bank') {
                    <svg:path d="M20 40V26l14-9 14 9v14ZM16 42h36" fill="#dfe5f7" stroke="#26313f" stroke-width="2.4" />
                    <svg:path class="ink" d="M64 30h66M22 80h130M22 146h20M54 146h20M86 146h20M118 146h20" />
                    <svg:path class="soft" d="M21 104h176M21 120h120M21 184h176M21 200h176M21 216h176M21 232h100" />
                }
                @default {
                    <svg:path class="ink" d="M22 32h130M22 80h130M22 157h104" />
                    <svg:path class="soft" d="M21 50h70M21 102h176M21 118h168M21 134h116M21 178h176M21 194h150" />
                    <svg:path d="M20 244c14-18 20 10 34-3s18-5 30 3 20-10 34-3" stroke="#26313f" stroke-width="2" />
                    <svg:circle cx="170" cy="236" r="26" stroke="#6b4f9a" stroke-width="2.5" />
                    <svg:circle cx="170" cy="236" r="18" stroke="#6b4f9a" stroke-width="1.5" />
                }
            }
        </svg>
    `,
})
export class PaperArtComponent {
    @Input() kind: PaperKind = 'deed';
}
