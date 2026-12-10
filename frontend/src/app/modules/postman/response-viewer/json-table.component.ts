import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { TranslocoPipe } from '@jsverse/transloco';
import { isSafeRasterImageDataUrl } from 'app/core/security/safe-url.util';
import { looksLikeImageBase64, normalizeImageDataUrl } from '../postman-audit-image.util';
import { formatHumanReadableKey } from '../postman-share.util';

@Component({
  selector: 'postman-json-table',
  standalone: true,
  imports: [CommonModule, JsonTableComponent, TranslocoPipe], // JsonTableComponent must be imported for recursive use
  template: `
    <ng-container *ngIf="parsedData as d">
      <!-- Primitives -->
      <div
        *ngIf="isPrimitive(d)"
        class="font-mono text-xs text-slate-800 dark:text-slate-200 break-all whitespace-pre-wrap select-text"
      >
        <span *ngIf="d === null" class="text-slate-400 italic">{{
          'postman.jsonTable.null' | transloco
        }}</span>
        <span *ngIf="typeof d === 'boolean'" class="text-purple-600">{{ d }}</span>
        <ng-container *ngIf="typeof d === 'string'">
          <div *ngIf="isImageValue(d); else plainString" class="space-y-2">
            <img
              [src]="imageSrc(d)"
              [alt]="'postman.responseViewer.auditPreview' | transloco"
              class="max-h-64 max-w-full rounded-lg border border-slate-200 object-contain dark:border-slate-700"
            />
          </div>
          <ng-template #plainString>
            <span class="font-sans text-slate-900 dark:text-slate-100">{{ d }}</span>
          </ng-template>
        </ng-container>
        <span *ngIf="typeof d === 'number'" class="text-blue-600 dark:text-blue-400">{{ d }}</span>
      </div>

      <!-- Arrays -->
      <div *ngIf="isArray(d)" class="border dark:border-slate-800 rounded-md overflow-hidden my-1">
        <div
          (click)="toggleExpanded()"
          class="px-2 py-1 bg-slate-100 dark:bg-slate-800/50 text-xs text-slate-500 font-mono border-b dark:border-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 select-none"
        >
          <span class="text-[10px]">{{ isExpanded ? '▼' : '▶' }}</span>
          <span>{{ 'postman.jsonTable.array' | transloco }} ({{ d.length }})</span>
        </div>
        <table *ngIf="isExpanded" class="w-full text-left text-xs border-collapse">
          <tbody>
            <tr
              *ngFor="let item of d; let i = index"
              class="border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30"
            >
              <td
                class="p-2 w-10 text-slate-400 font-mono text-[10px] border-r dark:border-slate-800 text-center align-top bg-slate-50/50 dark:bg-slate-900/20"
              >
                {{ i }}
              </td>
              <td class="p-2">
                <postman-json-table
                  [data]="item"
                  [expandAll]="_expandAll"
                  [depth]="depth + 1"
                ></postman-json-table>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Objects -->
      <div
        *ngIf="isObject(d)"
        class="border dark:border-slate-800 rounded-md overflow-hidden my-1 shadow-sm"
      >
        <div
          (click)="toggleExpanded()"
          class="px-2 py-1 bg-slate-100 dark:bg-slate-800/50 text-xs text-slate-500 font-mono border-b dark:border-slate-800 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 select-none"
        >
          <span class="text-[10px]">{{ isExpanded ? '▼' : '▶' }}</span>
          <span
            >{{ 'postman.jsonTable.object' | transloco }} ({{ getKeys(d).length }}
            {{
              getKeys(d).length === 1
                ? ('postman.jsonTable.key' | transloco)
                : ('postman.jsonTable.keys' | transloco)
            }})</span
          >
        </div>
        <table *ngIf="isExpanded" class="w-full text-left text-xs border-collapse">
          <tbody>
            <tr
              *ngFor="let key of getKeys(d)"
              class="border-b dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30"
            >
              <td
                class="p-2.5 w-1/3 min-w-[120px] max-w-[210px] align-top font-medium text-slate-600 dark:text-slate-400 border-r dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 break-words"
                [title]="key"
              >
                {{ formatKey(key) }}
              </td>
              <td class="p-2.5">
                <postman-json-table
                  [data]="d[key]"
                  [expandAll]="_expandAll"
                  [depth]="depth + 1"
                ></postman-json-table>
              </td>
            </tr>
            <tr *ngIf="getKeys(d).length === 0">
              <td class="p-2 text-slate-400 italic">{{ '{}' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </ng-container>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
    `,
  ],
})
export class JsonTableComponent implements OnInit {
  private _sanitizer = inject(DomSanitizer);
  private _data: any;
  private _userToggled = false;
  parsedData: any;
  isExpanded = true;

  @Input() depth = 0;

  @Input() set data(val: any) {
    this._data = val;
    this.parsedData = this.tryParse(val);
    if (!this._userToggled) {
      this.isExpanded = this._expandAll || this.depth < 2;
    }
  }

  @Input() set expandAll(value: boolean) {
    if (value) {
      this.isExpanded = true;
    }
    this._expandAll = value;
  }

  _expandAll = false;

  ngOnInit(): void {
    if (!this._userToggled) {
      this.isExpanded = this._expandAll || this.depth < 2;
    }
  }

  formatKey(key: string): string {
    return formatHumanReadableKey(key);
  }

  toggleExpanded() {
    this._userToggled = true;
    this.isExpanded = !this.isExpanded;
  }

  tryParse(val: any) {
    if (typeof val === 'string') {
      // Attempt to parse stringified JSON
      try {
        const trimmed = val.trim();
        // Simple heuristc: Must start with { or [
        if (
          (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
          (trimmed.startsWith('[') && trimmed.endsWith(']'))
        ) {
          const parsed = JSON.parse(val);
          if (typeof parsed === 'object' && parsed !== null) {
            return parsed;
          }
        }
      } catch {
        // Ignore failure, treat as string
      }
    }
    return val;
  }

  typeof(val: any): string {
    return typeof val;
  }

  isPrimitive(val: any): boolean {
    return val === null || typeof val !== 'object';
  }

  isArray(val: any): boolean {
    return Array.isArray(val);
  }

  isObject(val: any): boolean {
    return val !== null && typeof val === 'object' && !Array.isArray(val);
  }

  getKeys(val: any): string[] {
    return Object.keys(val);
  }

  isImageValue(val: unknown): boolean {
    return looksLikeImageBase64(val);
  }

  imageSrc(val: string): SafeUrl | string {
    const normalized = normalizeImageDataUrl(val);
    if (!isSafeRasterImageDataUrl(normalized)) return '';
    return this._sanitizer.bypassSecurityTrustUrl(normalized);
  }
}
