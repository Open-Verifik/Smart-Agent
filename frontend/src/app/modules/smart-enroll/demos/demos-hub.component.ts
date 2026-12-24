import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import {
    DEMO_SECTIONS,
    GALLERY_GROUPS,
    demoRoute,
    getDemoCatalogEntry,
    type DemoId,
} from './demo-catalog';
import { DemoCardArtComponent } from './shared/demo-card-art.component';

interface DemoCard {
    id: DemoId;
    href: string;
    icon: string;
    stepNumber?: number;
    badgeKey: string;
    titleKey: string;
    descriptionKey: string;
}

@Component({
    selector: 'app-demos-hub',
    standalone: true,
    imports: [NgTemplateOutlet, RouterLink, TranslocoModule, DemoCardArtComponent],
    templateUrl: './demos-hub.component.html',
    styleUrl: './styles/_demos-theme.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'flex flex-auto min-w-0 w-full',
    },
})
export class DemosHubComponent {
    /** HumanID first, then the checks on the person and the document. */
    readonly mainSections = DEMO_SECTIONS.filter((section) => section.id !== 'gallery').map((section) => ({
        id: section.id,
        demos: section.demoIds.map((id) => this.demoCard(id)),
    }));

    /** Face collection demos, still one click away but in a smaller list at the end. */
    readonly galleryGroups = GALLERY_GROUPS.map((group) => ({
        id: group.id,
        labelKey: `smartEnrollDemos.hub.sections.${group.id}`,
        demos: group.demoIds.map((id) => this.demoCard(id)),
    }));

    private demoCard(id: DemoId): DemoCard {
        const entry = getDemoCatalogEntry(id);
        return {
            id,
            href: demoRoute(id),
            icon: entry.icon,
            stepNumber: entry.stepNumber,
            badgeKey: `smartEnrollDemos.hub.demos.${id}.badge`,
            titleKey: `smartEnrollDemos.hub.demos.${id}.title`,
            descriptionKey: `smartEnrollDemos.hub.demos.${id}.description`,
        };
    }
}
