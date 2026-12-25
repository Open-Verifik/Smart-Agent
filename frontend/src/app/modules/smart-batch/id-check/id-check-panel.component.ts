import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslocoModule } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { IdCheckAnswer, IdCheckPrice, SmartReportService } from '../smart-report.service';
import {
    ID_CHECK_QUESTIONS,
    idCheckCost,
    idCheckError,
    IdCheckError,
    IdCheckQuestion,
    idCheckTone,
    idCheckVerdict,
    mayStillBeRunning,
} from './id-check.util';
import { readIdPhoto } from './id-photo.util';

type Side = 'front' | 'back';

const TONE_LOOK = {
    clear: {
        icon: 'verified_user',
        box: 'border-emerald-200/85 bg-gradient-to-r from-emerald-50 via-teal-50/60 to-white text-emerald-950 dark:border-emerald-900/60 dark:from-emerald-950/50 dark:via-gray-900/90 dark:to-gray-900 dark:text-emerald-100',
    },
    review: {
        icon: 'info',
        box: 'border-indigo-200/90 bg-gradient-to-r from-indigo-50/95 via-blue-50/85 to-violet-50/90 text-indigo-950 dark:border-indigo-800/60 dark:from-indigo-950/60 dark:via-blue-950/40 dark:to-violet-950/45 dark:text-indigo-100',
    },
    alert: {
        icon: 'gpp_bad',
        box: 'border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-indigo-50/70 text-rose-950 dark:border-rose-900/60 dark:from-rose-950/55 dark:via-gray-900/90 dark:to-indigo-950/40 dark:text-rose-100',
    },
};

/**
 * Optional scan of the ID of a document's owner or signer, before a report runs.
 * Closed, it asks for nothing and costs nothing: the report uses the type and number that were typed.
 */
@Component({
    selector: 'id-check-panel',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslocoModule],
    templateUrl: './id-check-panel.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IdCheckPanelComponent {
    readonly documentType = input('');
    readonly documentNumber = input('');
    readonly fullName = input('');
    /** The scan that goes with the report, or null. */
    readonly answer = input<IdCheckAnswer | null>(null);
    readonly answerChange = output<IdCheckAnswer | null>();

    private readonly _reports = inject(SmartReportService);

    protected readonly questions = ID_CHECK_QUESTIONS;
    protected readonly sides: Side[] = ['front', 'back'];
    protected readonly price = signal<IdCheckPrice | null>(null);
    protected readonly priceFailed = signal(false);
    protected readonly photos = signal<Record<Side, string | null>>({ front: null, back: null });
    protected readonly asked = signal<IdCheckQuestion[]>([...ID_CHECK_QUESTIONS]);
    protected readonly scanning = signal(false);
    protected readonly error = signal<IdCheckError | null>(null);

    protected readonly cost = computed(() => {
        const price = this.price();
        return price ? idCheckCost(price, this.asked()) : null;
    });
    protected readonly verdict = computed(() => {
        const answer = this.answer();
        return answer ? idCheckVerdict(answer, this.documentNumber()) : null;
    });
    protected readonly look = computed(() => TONE_LOOK[idCheckTone(this.verdict() ?? 'not_compared')]);

    /** Kept while the server may still be working on it, so a second try is never charged twice. */
    private _requestId: string | null = null;

    protected async onToggle(event: Event): Promise<void> {
        const isOpen = (event.target as HTMLDetailsElement).open;
        if (isOpen && !this.price()) await this.loadPrice();
    }

    protected async loadPrice(): Promise<void> {
        this.priceFailed.set(false);
        try {
            this.price.set(await firstValueFrom(this._reports.quoteIdCheck()));
        } catch {
            this.priceFailed.set(true);
        }
    }

    protected async onPhoto(side: Side, event: Event): Promise<void> {
        const field = event.target as HTMLInputElement;
        const file = field.files?.[0];
        field.value = '';
        if (!file) return;
        this._changed();
        try {
            const photo = await readIdPhoto(file);
            this.photos.update((photos) => ({ ...photos, [side]: photo }));
        } catch {
            this.error.set('photo');
        }
    }

    protected removePhoto(side: Side): void {
        this._changed();
        this.photos.update((photos) => ({ ...photos, [side]: null }));
    }

    protected toggleQuestion(question: IdCheckQuestion): void {
        this._changed();
        this.asked.update((asked) => ID_CHECK_QUESTIONS.filter((item) => asked.includes(item) !== (item === question)));
    }

    protected credits(value: number): string {
        return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
    }

    protected async scan(): Promise<void> {
        const { front, back } = this.photos();
        if (!front || !this.price() || this.scanning()) return;
        this.scanning.set(true);
        this.error.set(null);
        this._requestId ??= crypto.randomUUID();
        try {
            const answer = await firstValueFrom(
                this._reports.runIdCheck({
                    requestId: this._requestId,
                    frontImage: front,
                    ...(back ? { backImage: back } : {}),
                    ...(this.documentType() ? { documentType: this.documentType() } : {}),
                    questions: this.asked(),
                    expected: { documentNumber: this.documentNumber().trim(), fullName: this.fullName().trim() },
                })
            );
            this._requestId = null;
            if (answer.status !== 'done') {
                this.error.set('unreadable');
                return;
            }
            this.photos.set({ front: null, back: null });
            this.answerChange.emit(answer);
        } catch (error) {
            if (!mayStillBeRunning(error)) this._requestId = null;
            this.error.set(idCheckError(error));
        } finally {
            this.scanning.set(false);
        }
    }

    protected discard(): void {
        this._changed();
        this.answerChange.emit(null);
    }

    private _changed(): void {
        this._requestId = null;
        this.error.set(null);
    }
}
