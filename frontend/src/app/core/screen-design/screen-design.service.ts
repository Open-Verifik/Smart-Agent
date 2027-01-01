import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';

/** Whether the redesigned screens are on. The previous ones stay behind this, so they can come back. */
@Injectable({ providedIn: 'root' })
export class ScreenDesignService {
    readonly available = environment.newScreensAvailable;
}
