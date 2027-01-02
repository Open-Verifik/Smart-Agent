import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { NgApexchartsModule } from 'ng-apexcharts';
import { HomeChartsBase } from './home-charts.base';

/** The charts that were on Home. They don't follow the filters of the page around them. */
@Component({
    selector: 'usage-charts',
    standalone: true,
    imports: [DecimalPipe, MatIconModule, NgApexchartsModule, RouterLink, TranslocoModule],
    templateUrl: './usage-charts.component.html',
    styleUrl: './usage-charts.component.scss',
})
export class UsageChartsComponent extends HomeChartsBase {
    constructor() {
        super();
        this._homeService.fetchStats();
    }
}
