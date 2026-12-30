import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, Input, OnChanges, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { UserService } from 'app/core/user/user.service';
import { resolveUnifiedPlanTier, UnifiedPlanInfo } from 'app/modules/smart-enroll/projects/unified-billing.util';
import { Subscription } from 'rxjs';
import { KYB_COST_PEOPLE } from '../../corporate-docs/kyb-cost.util';
import { PersonCheck, PersonCheckCost, personCosts, personPrices, sumCredits } from './person-cost.util';

const MOST_PEOPLE = 20;

const ICONS: Record<PersonCheck, string> = {
    face: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20.5c.6-4 3.4-6 7.5-6s6.9 2 7.5 6',
    fakes: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21M8 10.5l2 2 3.5-3.5',
    match: 'M8 7H4v4M4 7l5 5M16 17h4v-4M20 17l-5-5',
    scan: 'M3.5 6h17v12h-17ZM8.5 9.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM14 10h3.5M14 13.5h3.5',
};

/** What each person of the company has to do, and what each of those checks costs the client. */
@Component({
    selector: 'person-checks',
    standalone: true,
    imports: [ReactiveFormsModule, TranslocoModule],
    templateUrl: './person-checks.component.html',
    styleUrl: './person-checks.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonChecksComponent implements OnChanges {
    @Input({ required: true }) policy!: FormGroup;

    private _cdr = inject(ChangeDetectorRef);
    private _changes?: Subscription;

    readonly icons = ICONS;
    readonly mostPeople = MOST_PEOPLE;
    readonly settings = [
        { check: 'scan', control: 'requireDocumentScan' },
        { check: 'fakes', control: 'documentLiveness' },
        { check: 'face', control: 'requireLiveness' },
    ] as const;
    people = KYB_COST_PEOPLE;
    plan: UnifiedPlanInfo = resolveUnifiedPlanTier(null);

    constructor() {
        inject(UserService)
            .user$.pipe(takeUntilDestroyed())
            .subscribe((user) => {
                this.plan = resolveUnifiedPlanTier(user);
                this._cdr.markForCheck();
            });
        inject(DestroyRef).onDestroy(() => this._changes?.unsubscribe());
    }

    ngOnChanges(): void {
        this._changes?.unsubscribe();
        this._changes = this.policy.valueChanges.subscribe(() => this._cdr.markForCheck());
    }

    get asksForId(): boolean {
        return Boolean(this.policy.get('requireDocumentScan')?.value);
    }

    get costs(): PersonCheckCost[] {
        return personCosts(this.policy.getRawValue(), this.plan.tier);
    }

    get perPerson(): number {
        return sumCredits(this.costs);
    }

    get total(): number {
        return sumCredits(this.costs, this.people);
    }

    priceOf(check: PersonCheck): number {
        return personPrices(this.plan.tier)[check];
    }

    changePeople(by: number): void {
        this.people = Math.min(MOST_PEOPLE, Math.max(1, this.people + by));
    }
}
