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
        class="font-mono text-xs text-slate-800 dark:text-slate-200 break-words whitespace-pre-wrap select-text"
        [class.text-[11px]]="compactPrint"
        [class.leading-snug]="compactPrint"
      >
        <span *ngIf="d === null" class="text-slate-400 italic">{{
          'postman.jsonTable.null' | transloco
        }}</span>
        <span *ngIf="typeof d === 'boolean'" class="text-purple-600 dark:text-purple-400">{{ d }}</span>
        <ng-container *ngIf="typeof d === 'string'">
          <ng-container *ngIf="compactPrint && isLargeBase64String(d); else printOrNormalString">
            <span class="font-mono text-[11px] italic text-slate-500 dark:text-slate-400">
              [Base64 payload omitted for print]
            </span>
          </ng-container>
          <ng-template #printOrNormalString>
            <div *ngIf="isImageValue(d); else plainString" class="space-y-2">
              <img
                [src]="imageSrc(d)"
                [alt]="'postman.responseViewer.auditPreview' | transloco"
                class="max-h-64 max-w-full rounded-lg border border-slate-200 object-contain dark:border-slate-700"
              />
            </div>
            <ng-template #plainString>
              <span class="font-sans text-slate-900 dark:text-slate-100 print:text-slate-900">{{ d }}</span>
            </ng-template>
          </ng-template>
        </ng-container>
        <span *ngIf="typeof d === 'number'" class="text-blue-600 dark:text-blue-400 print:text-slate-900">{{ d }}</span>
      </div>

      <!-- Compact Print Mode Layout -->
      <ng-container *ngIf="compactPrint && !isPrimitive(d); else standardTableView">
        <!-- Arrays in compact print mode -->
        <div *ngIf="isArray(d)" class="space-y-1.5">
          @if (compactArrayPrimitives(d); as primitiveItems) {
            <div class="rounded border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-[11px] text-slate-800 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200 print:border-slate-300 print:bg-white print:text-slate-900">
              {{ primitiveItems }}
            </div>
          } @else {
            <div *ngFor="let item of d; let i = index" class="rounded border border-slate-200 p-2 dark:border-slate-800 print:border-slate-300 print:p-1.5 break-inside-avoid">
              <div class="mb-1 text-[10px] font-mono font-semibold uppercase tracking-wide text-slate-400 print:text-slate-500">
                #{{ i + 1 }}
              </div>
              <postman-json-table
                [data]="item"
                [expandAll]="true"
                [compactPrint]="true"
                [depth]="depth + 1"
              ></postman-json-table>
            </div>
          }
        </div>

        <!-- Objects in compact print mode -->
        <div *ngIf="isObject(d)">
          @if (shouldUnwrapSingleKey(d); as singleKey) {
            <postman-json-table
              [data]="d[singleKey]"
              [expandAll]="true"
              [compactPrint]="true"
              [depth]="depth"
            ></postman-json-table>
          } @else {
            @if (getCompactScalarKeys(d); as scalarKeys) {
              @if (scalarKeys.length > 0) {
                <div class="grid grid-cols-1 gap-x-4 gap-y-1 rounded border border-slate-200 bg-slate-50/50 p-2 sm:grid-cols-2 print:grid-cols-2 dark:border-slate-800 dark:bg-slate-900/40 print:border-slate-300 print:bg-white">
                  <div
                    *ngFor="let key of scalarKeys"
                    class="min-w-0 py-0.5"
                    [class.col-span-full]="isLongScalarValue(d[key])"
                  >
                    <div class="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 print:text-slate-600">
                      {{ formatKey(key) }}
                    </div>
                    <div class="mt-0.5">
                      <postman-json-table
                        [data]="d[key]"
                        [expandAll]="true"
                        [compactPrint]="true"
                        [depth]="depth + 1"
                      ></postman-json-table>
                    </div>
                  </div>
                </div>
              }
            }

            @for (key of getCompactNestedKeys(d); track key) {
              <div class="mt-2 rounded border border-slate-200 p-2 dark:border-slate-800 print:border-slate-300 print:p-1.5">
                <div class="mb-1.5 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:text-slate-300 print:border-slate-300 print:text-slate-800">
                  {{ formatKey(key) }}
                </div>
                <postman-json-table
                  [data]="d[key]"
                  [expandAll]="true"
                  [compactPrint]="true"
                  [depth]="depth + 1"
                ></postman-json-table>
              </div>
            }

            @if (getDisplayKeys(d).length === 0) {
              <div class="text-[11px] italic text-slate-400">{{ '{}' }}</div>
            }
          }
        </div>
      </ng-container>

      <!-- Standard Collapsible Nested Table Mode -->
      <ng-template #standardTableView>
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
                    [compactPrint]="compactPrint"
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
                    [compactPrint]="compactPrint"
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
      </ng-template>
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
  @Input() compactPrint = false;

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

  getDisplayKeys(val: any): string[] {
    const keys = this.getKeys(val);
    if (!this.compactPrint) return keys;
    return keys.filter((k) => {
      const v = val[k];
      if (v === null || v === undefined) return false;
      if (typeof v === 'string' && !v.trim()) return false;
      if (Array.isArray(v) && v.length === 0) return false;
      if (this.isObject(v) && this.getDisplayKeys(v).length === 0) return false;
      return true;
    });
  }

  shouldUnwrapSingleKey(val: any): string | null {
    if (!this.compactPrint || !this.isObject(val)) return null;
    const keys = this.getDisplayKeys(val);
    if (keys.length === 1 && keys[0] === 'data' && this.isObject(val['data'])) {
      return 'data';
    }
    return null;
  }

  getCompactScalarKeys(val: any): string[] {
    return this.getDisplayKeys(val).filter((k) => this.isPrimitive(this.tryParse(val[k])));
  }

  getCompactNestedKeys(val: any): string[] {
    return this.getDisplayKeys(val).filter((k) => !this.isPrimitive(this.tryParse(val[k])));
  }

  isLongScalarValue(val: unknown): boolean {
    if (typeof val !== 'string') return false;
    return val.trim().length > 100 || val.includes('\n');
  }

  compactArrayPrimitives(arr: unknown[]): string | null {
    if (!arr.length || !arr.every((item) => this.isPrimitive(item))) return null;
    const items = arr.filter((v) => v !== null && v !== undefined && String(v).trim() !== '');
    if (!items.length) return null;
    return items.map((v) => String(v).trim()).join(', ');
  }

  isLargeBase64String(val: string): boolean {
    const trimmed = val.trim();
    if (trimmed.startsWith('data:application/pdf;base64,') && trimmed.length > 120) {
      return true;
    }
    return trimmed.length > 400 && /^[A-Za-z0-9+/=]+$/.test(trimmed);
  }

  isImageValue(val: unknown): boolean {
    return typeof val === 'string' && looksLikeImageBase64(val);
  }

  imageSrc(val: string): SafeUrl {
    const normalized = normalizeImageDataUrl(val);
    if (!isSafeRasterImageDataUrl(normalized)) {
      return this._sanitizer.bypassSecurityTrustUrl('');
    }
    return this._sanitizer.bypassSecurityTrustUrl(normalized);
  }
}
