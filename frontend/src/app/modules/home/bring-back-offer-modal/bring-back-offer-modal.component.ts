import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import type { BringBackOffer } from 'app/core/user/user.types';
import type { BringBackModalDismissReason } from './bring-back-offer-storage';

export interface BringBackOfferModalData {
	offer: BringBackOffer;
}

@Component({
	selector: 'home-bring-back-offer-modal',
	standalone: true,
	imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule],
	template: `
		<div class="flex max-w-lg flex-col bg-white dark:bg-zinc-900">
			<div
				class="flex items-start justify-between gap-4 border-b border-indigo-200/90 bg-gradient-to-r from-indigo-50/90 via-blue-50/75 to-white px-6 pb-4 pt-6 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-zinc-900"
			>
				<div class="flex min-w-0 items-start gap-3">
					<div
						class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-100/80 text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/80 dark:text-indigo-300"
					>
						<mat-icon class="!h-5 !w-5 !text-[20px]">local_offer</mat-icon>
					</div>
					<div class="min-w-0 space-y-1">
						<p
							class="inline-flex rounded-full border border-indigo-200/90 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-200"
						>
							{{ 'addCredits.promo.bringBack.badge' | transloco }}
						</p>
						<h2 class="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
							{{
								'addCredits.promo.bringBack.title'
									| transloco: { multiplier: offer.multiplier }
							}}
						</h2>
					</div>
				</div>
				<button
					mat-icon-button
					type="button"
					(click)="close('maybe_later')"
					class="!-mr-2 shrink-0 !text-zinc-400 hover:!text-zinc-700 dark:hover:!text-zinc-200"
					[attr.aria-label]="'home.bringBackModal.maybeLater' | transloco"
				>
					<mat-icon>close</mat-icon>
				</button>
			</div>

			<div class="space-y-4 px-6 py-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
				<p *ngIf="offer.tier === 'triple'; else doubleBody">
					{{
						'addCredits.promo.bringBack.bodyTriple'
							| transloco: { multiplier: offer.multiplier }
					}}
				</p>
				<ng-template #doubleBody>
					<p>
						{{
							'addCredits.promo.bringBack.body'
								| transloco
									: {
											multiplier: offer.multiplier,
											exampleReceived: exampleReceived,
									  }
						}}
					</p>
				</ng-template>
				<p class="text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300 sm:text-sm">
					{{
						'addCredits.promo.bringBack.deadline'
							| transloco: { expiresAt: (offer.expiresAt | date: 'medium') || '' }
					}}
				</p>
			</div>

			<div
				class="flex flex-col gap-2 border-t border-zinc-200/85 px-6 py-4 dark:border-zinc-800 sm:flex-row sm:flex-wrap sm:justify-end"
			>
				<button
					type="button"
					class="order-3 sm:order-1 inline-flex min-h-[38px] items-center justify-center rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
					(click)="close('maybe_later')"
				>
					{{ 'home.bringBackModal.maybeLater' | transloco }}
				</button>
				<button
					type="button"
					class="order-2 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
					(click)="close('view_plans')"
				>
					<mat-icon class="!h-4 !w-4 !text-[16px]">credit_card</mat-icon>
					<span>{{ 'home.bringBackModal.viewPlans' | transloco }}</span>
				</button>
				<button
					type="button"
					class="order-1 sm:order-3 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
					(click)="close('accepted')"
				>
					<mat-icon class="!h-4 !w-4 !text-[16px] !text-white dark:!text-zinc-900">payments</mat-icon>
					<span>{{ 'home.bringBackModal.okLetsDoIt' | transloco }}</span>
				</button>
			</div>
		</div>
	`,
	styles: [
		`
			:host {
				display: block;
			}
		`,
	],
})
export class BringBackOfferModalComponent {
	private _dialogRef = inject(MatDialogRef<BringBackOfferModalComponent, BringBackModalDismissReason>);
	private _data = inject<BringBackOfferModalData>(MAT_DIALOG_DATA);

	readonly offer = this._data.offer;
	readonly exampleReceived = 50 * (this.offer.multiplier || 2);

	close(reason: BringBackModalDismissReason): void {
		this._dialogRef.close(reason);
	}
}
