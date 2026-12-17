import {
  Component,
  ChangeDetectionStrategy,
  EventEmitter,
  inject,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ApiEndpoint, PostmanFolderDto, SidebarFolderNode } from '../postman.types';
import { PostmanService } from '../postman.service';
import { PostmanEndpointLabelComponent } from '../postman-endpoint-label.component';
import { PostmanEndpointActionsComponent } from './postman-endpoint-actions.component';
import {
  getAppFeatureCatalogCopy,
  localizedCatalogFallbackTitle,
  resolvePostmanEndpointCopy,
} from '../postman-endpoint-copy.util';
import { endpointNeedsSubscriptionUpgrade } from '../postman-subscription-access.util';

@Component({
  selector: 'postman-sidebar-folder',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatIconModule,
    MatDividerModule,
    MatMenuModule,
    MatTooltipModule,
    DragDropModule,
    TranslocoPipe,
    PostmanSidebarFolderComponent,
    PostmanEndpointLabelComponent,
    PostmanEndpointActionsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      :host .cdk-drag-placeholder {
        min-height: 2.25rem;
        background: rgb(148 163 184 / 0.25);
        border-radius: 0.375rem;
        transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
      }
      :host .cdk-drag-animating {
        transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
      }
      :host .cdk-drop-list-dragging .cdk-drag:not(.cdk-drag-placeholder) {
        transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
      }
      .postman-folder-chevron {
        transition: transform 0.16s ease;
      }
      .postman-folder-chevron.is-collapsed {
        transform: rotate(-90deg);
      }
      @media (prefers-reduced-motion: reduce) {
        .postman-folder-chevron {
          transition: none;
        }
      }
      @media (hover: none), (pointer: coarse) {
        .postman-folder-more-btn,
        .postman-folder-drag-btn {
          min-width: 28px;
          min-height: 28px;
          opacity: 1 !important;
        }
      }
    `,
  ],
  template: `
    <ng-container *ngFor="let node of nodes; trackBy: trackByFolder">
      <div
        *ngIf="!sidebarCollapsed"
        class="group/frow flex items-center gap-1 rounded-md px-1 py-0.5 transition-colors hover:bg-slate-200/60 dark:hover:bg-slate-800/70"
      >
        <button
          type="button"
          [attr.aria-expanded]="!isFolderCollapsed(node.folder._id)"
          (click)="toggleFolderCollapse.emit(node.folder._id)"
          class="flex min-h-[28px] min-w-0 flex-1 items-center gap-1.5 rounded-md px-1 py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <svg
            class="postman-folder-chevron h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
            [class.is-collapsed]="isFolderCollapsed(node.folder._id)"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
              clip-rule="evenodd"
            />
          </svg>
          <svg
            class="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z"
            />
          </svg>
          <span class="min-w-0 flex-1 truncate text-xs font-semibold text-slate-700 dark:text-slate-200">{{
            node.folder.name
          }}</span>
          <span
            class="ml-auto shrink-0 rounded-full border border-slate-200 bg-white px-1.5 py-0 font-mono text-[10px] font-semibold leading-4 tabular-nums text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
          >
            {{ folderEndpointTotalRecursive(node) }}
          </span>
        </button>
        <button
          type="button"
          class="postman-folder-more-btn inline-flex h-6 w-6 min-w-0 shrink-0 items-center justify-center rounded-md text-slate-400 opacity-0 transition-opacity hover:bg-white hover:text-slate-700 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 group-hover/frow:opacity-100 group-focus-within/frow:opacity-100 dark:text-slate-500 dark:hover:bg-slate-900 dark:hover:text-slate-200"
          [matMenuTriggerFor]="folderActions"
          [attr.aria-label]="'postman.sidebar.folderActions' | transloco: { name: node.folder.name }"
          (click)="$event.stopPropagation()"
        >
          <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              d="M10 6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 5.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm0 5.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"
            />
          </svg>
        </button>
        <mat-menu #folderActions="matMenu">
          <button mat-menu-item (click)="addSubfolder.emit(node.folder._id)">
            <mat-icon class="!w-4 !h-4 !mr-2">create_new_folder</mat-icon>
            {{ 'postman.sidebar.newSubfolder' | transloco }}
          </button>
          <button mat-menu-item (click)="renameFolder.emit(node.folder)">
            <mat-icon class="!w-4 !h-4 !mr-2">edit</mat-icon>
            {{ 'postman.sidebar.renameFolder' | transloco }}
          </button>
          <button mat-menu-item (click)="emitDeleteFolder(node)">
            <mat-icon class="!w-4 !h-4 !mr-2">delete</mat-icon>
            {{ 'postman.sidebar.deleteFolder' | transloco }}
          </button>
        </mat-menu>
      </div>

      <div
        *ngIf="
          sidebarCollapsed ||
          !isFolderCollapsed(node.folder._id) ||
          (searchQuery && searchQuery.length > 0)
        "
        [class.pl-2.5]="!sidebarCollapsed"
        [class.border-l]="!sidebarCollapsed"
        [class.ml-3]="!sidebarCollapsed"
        class="mt-0.5 mb-1 space-y-0.5 border-slate-200 dark:border-slate-800"
      >
        <postman-sidebar-folder
          *ngIf="node.children.length"
          [nodes]="node.children"
          [sidebarCollapsed]="sidebarCollapsed"
          [collapsedFolderIds]="collapsedFolderIds"
          [folderMenuOptions]="folderMenuOptions"
          [selectedEndpoint]="selectedEndpoint"
          [searchQuery]="searchQuery"
          (toggleFolderCollapse)="toggleFolderCollapse.emit($event)"
          (addSubfolder)="addSubfolder.emit($event)"
          (renameFolder)="renameFolder.emit($event)"
          (deleteFolder)="deleteFolder.emit($event)"
          (selectEndpoint)="selectEndpoint.emit($event)"
          (moveEndpoint)="moveEndpoint.emit($event)"
          (renameEndpoint)="renameEndpoint.emit($event)"
          (pinEndpoint)="pinEndpoint.emit($event)"
        />

        <div
          cdkDropList
          [id]="'postman-folder-eps-' + node.folder._id"
          [cdkDropListData]="node.endpoints"
          (cdkDropListDropped)="onFolderEndpointDrop($event, node.folder._id)"
          class="min-h-[2.25rem]"
        >
          <div
            *ngIf="!sidebarCollapsed && node.endpoints.length === 0"
            class="pointer-events-none select-none rounded-md border border-dashed border-slate-200/90 px-2 py-1.5 text-center text-[11px] leading-snug text-slate-400 dark:border-slate-600 dark:text-slate-500"
          >
            {{ 'postman.sidebar.emptyFolderDropHint' | transloco }}
          </div>
          <div
            *ngFor="let endpoint of node.endpoints; trackBy: trackByEndpoint"
            cdkDrag
            [cdkDragData]="endpoint"
            [cdkDragDisabled]="isEndpointDragDisabled(endpoint)"
            class="group/row relative flex items-center gap-0 rounded-md transition-colors hover:bg-slate-200/60 dark:hover:bg-slate-800/70"
            [ngClass]="
              selectedEndpoint?.id === endpoint.id
                ? 'bg-blue-50/90 shadow-[inset_2px_0_0_rgb(37,99,235)] dark:bg-blue-500/15 dark:shadow-[inset_2px_0_0_rgb(96,165,250)]'
                : ''
            "
          >
            <button
              *ngIf="!sidebarCollapsed && endpoint.code"
              type="button"
              cdkDragHandle
              class="postman-folder-drag-btn inline-flex h-6 w-5 min-w-0 shrink-0 cursor-grab items-center justify-center rounded text-slate-400 opacity-75 transition-opacity hover:text-slate-600 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 active:cursor-grabbing dark:text-slate-500 dark:hover:text-slate-300"
              [attr.aria-label]="'postman.sidebar.dragToMove' | transloco"
              [matTooltip]="'postman.sidebar.dragToMove' | transloco"
              matTooltipPosition="right"
              [matTooltipHideDelay]="0"
              matTooltipTouchGestures="off"
              matTooltipClass="postman-endpoint-tooltip"
              (click)="$event.preventDefault(); $event.stopPropagation()"
            >
              <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <circle cx="5.5" cy="3.5" r="1.15" />
                <circle cx="10.5" cy="3.5" r="1.15" />
                <circle cx="5.5" cy="8" r="1.15" />
                <circle cx="10.5" cy="8" r="1.15" />
                <circle cx="5.5" cy="12.5" r="1.15" />
                <circle cx="10.5" cy="12.5" r="1.15" />
              </svg>
            </button>
            <a
              [routerLink]="['/postman']"
              [queryParams]="endpoint.code ? { code: endpoint.code } : {}"
              queryParamsHandling="merge"
              (click)="selectEndpoint.emit(endpoint)"
              class="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 pr-14 text-xs text-left no-underline text-inherit rounded-md"
              [class.font-semibold]="selectedEndpoint?.id === endpoint.id"
            >
            <span
              class="font-mono text-[10px] font-bold rounded border px-1 py-0.5 flex-shrink-0 w-10 flex items-center justify-center"
              [ngClass]="{
                'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-400 dark:border-emerald-500/25': endpoint.method === 'GET',
                'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/12 dark:text-amber-400 dark:border-amber-500/25': endpoint.method === 'POST',
                'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-500/12 dark:text-blue-400 dark:border-blue-500/25': endpoint.method === 'PUT' || endpoint.method === 'PATCH',
                'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-400 dark:border-rose-500/25': endpoint.method === 'DELETE',
              }"
            >
              {{ sidebarCollapsed ? endpoint.method.substring(0, 1) : endpoint.method }}
            </span>
            <postman-endpoint-label
              *ngIf="!sidebarCollapsed"
              class="min-w-0 flex-1 select-text"
              [country]="endpoint.country"
              [title]="endpointDisplayCopy(endpoint).title"
              [tooltipTitle]="endpointDisplayCopy(endpoint).fullTitle"
              [preformatted]="true"
              size="sm"
              [maxLines]="2"
            />
            <span
              *ngIf="!sidebarCollapsed && needsSubscriptionUpgrade(endpoint)"
              class="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-white"
              [matTooltip]="'postman.subscriptionLock.badgeTooltip' | transloco"
            >
              <mat-icon class="!h-2.5 !w-2.5 !text-[10px] !leading-none" aria-hidden="true">lock</mat-icon>
              {{ 'postman.subscriptionLock.badge' | transloco }}
            </span>
          </a>
          <postman-endpoint-actions
            *ngIf="!sidebarCollapsed && endpoint.code"
            [endpoint]="endpoint"
            [isSelected]="selectedEndpoint?.id === endpoint.id"
            [pinned]="isEndpointPinned(endpoint)"
            [pinTitle]="endpointDisplayCopy(endpoint).title"
            [showMoveSection]="hasMoveTargets(endpoint)"
            [moveOptions]="folderMenuOptionsFiltered(endpoint)"
            (moveEndpoint)="moveEndpoint.emit($event)"
            (renameEndpoint)="renameEndpoint.emit($event)"
            (pinEndpoint)="pinEndpoint.emit($event)"
          />
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class PostmanSidebarFolderComponent {
  private _postman = inject(PostmanService);
  private _transloco = inject(TranslocoService);

  readonly needsSubscriptionUpgrade = endpointNeedsSubscriptionUpgrade;

  @Input({ required: true }) nodes!: SidebarFolderNode[];
  @Input() sidebarCollapsed = false;
  @Input() collapsedFolderIds: Set<string> = new Set();
  @Input() folderMenuOptions: { id: string; label: string }[] = [];
  @Input() selectedEndpoint: ApiEndpoint | null = null;
  @Input() searchQuery = '';

  @Output() toggleFolderCollapse = new EventEmitter<string>();
  @Output() addSubfolder = new EventEmitter<string>();
  @Output() renameFolder = new EventEmitter<PostmanFolderDto>();
  @Output() deleteFolder = new EventEmitter<{
    folder: PostmanFolderDto;
    subtreeEndpointCount: number;
    directChildFolderCount: number;
  }>();
  @Output() selectEndpoint = new EventEmitter<ApiEndpoint>();
  @Output() moveEndpoint = new EventEmitter<{ endpoint: ApiEndpoint; folderId: string | null }>();
  @Output() renameEndpoint = new EventEmitter<ApiEndpoint>();
  @Output() pinEndpoint = new EventEmitter<ApiEndpoint>();

  folderMenuOptionsFiltered(endpoint: ApiEndpoint): { id: string; label: string }[] {
    const cur = endpoint.postmanFolderId ?? null;
    return this.folderMenuOptions.filter((o) => o.id !== cur);
  }

  hasMoveTargets(endpoint: ApiEndpoint): boolean {
    if (endpoint.postmanFolderId) {
      return true;
    }
    return this.folderMenuOptionsFiltered(endpoint).length > 0;
  }

  trackByFolder(_i: number, n: SidebarFolderNode) {
    return n.folder._id;
  }

  emitDeleteFolder(node: SidebarFolderNode) {
    this.deleteFolder.emit({
      folder: node.folder,
      subtreeEndpointCount: this.folderEndpointTotalRecursive(node),
      directChildFolderCount: node.children.length,
    });
  }

  /**
   * Endpoints in this folder plus every nested subfolder (whole subtree).
   */
  folderEndpointTotalRecursive(node: SidebarFolderNode): number {
    let total = node.endpoints.length;
    for (const child of node.children) {
      total += this.folderEndpointTotalRecursive(child);
    }
    return total;
  }

  trackByEndpoint(_i: number, ep: ApiEndpoint) {
    return ep.id;
  }

  isFolderCollapsed(folderId: string): boolean {
    return this.collapsedFolderIds.has(folderId);
  }

  isEndpointPinned(endpoint: ApiEndpoint): boolean {
    return this._postman.isEndpointPinned(endpoint);
  }

  endpointDisplayCopy(endpoint: ApiEndpoint) {
    const catalogCopy = endpoint.code
      ? getAppFeatureCatalogCopy(this._transloco, endpoint.code)
      : {};
    return resolvePostmanEndpointCopy({
      endpoint,
      catalogTitle:
        catalogCopy.title ??
        localizedCatalogFallbackTitle(endpoint, this._transloco.getActiveLang()),
      catalogDescription: catalogCopy.description ?? endpoint.description ?? '',
      locale: this._transloco.getActiveLang(),
    });
  }

  endpointDisplayTitle(endpoint: ApiEndpoint): string {
    return this.endpointDisplayCopy(endpoint).title;
  }

  isEndpointDragDisabled(ep: ApiEndpoint): boolean {
    return (
      this.sidebarCollapsed ||
      Boolean(this.searchQuery?.trim()) ||
      !ep.code
    );
  }

  onFolderEndpointDrop(event: CdkDragDrop<ApiEndpoint[]>, folderId: string) {
    const endpoint = event.item.data as ApiEndpoint;
    if (!endpoint?.code) {
      return;
    }
    if (event.previousContainer === event.container && event.previousIndex === event.currentIndex) {
      return;
    }

    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }

    this._postman
      .upsertEndpointLayout(endpoint, {
        folder: folderId,
        sortOrder: event.currentIndex,
      })
      .subscribe({
        next: () => this._postman.loadExplorerData(),
        error: (e) => {
          console.error(e);
          this._postman.loadExplorerData();
        },
      });
  }
}
