import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';

/**
 * Whether this address shows the redesigned screens. Production keeps the previous ones until
 * the release, so there it is off.
 */
@Injectable({ providedIn: 'root' })
export class ScreenDesignService {
    readonly available = environment.newScreensAvailable;
}
