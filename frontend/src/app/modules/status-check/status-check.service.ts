import { Injectable, inject } from '@angular/core';
import { HttpWrapperService } from 'app/core/services/http-wrapper.service';
import { SessionService } from 'app/core/services/session.service';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class StatusCheckService {
    private baseUrl = environment.baseUrl;
    private _httpWrapper = inject(HttpWrapperService);
    private _sessionService = inject(SessionService, { optional: true });

    isSignedIn(): boolean {
        return this._sessionService
            ? this._sessionService.isTokenValid()
            : Boolean(localStorage.getItem('accessToken'));
    }

    getStatusRecord(data: any): Observable<any> {
        const path = this.isSignedIn() ? '/v2/api-status-records' : '/v2/public/api-status-records';
        return this._httpWrapper.sendRequest('get', this.baseUrl + path, data);
    }

    getIncidentsSubscriptions(data: any): Observable<any> {
        return this._httpWrapper.sendRequest(
            'get',
            this.baseUrl + '/v2/incident-subscriptions',
            data
        );
    }

    postIncidentsSubscriptions(data: any): Observable<any> {
        return this._httpWrapper.sendRequest(
            'post',
            this.baseUrl + '/v2/incident-subscriptions',
            data
        );
    }

    putIncidentsSubscriptions(data: any): Observable<any> {
        return this._httpWrapper.sendRequest(
            'put',
            this.baseUrl + '/v2/incident-subscriptions/' + data._id,
            data
        );
    }

    deleteIncidentsSubscriptions(data: any): Observable<any> {
        return this._httpWrapper.sendRequest(
            'delete',
            this.baseUrl + '/v2/incident-subscriptions/' + data._id,
            data
        );
    }

    getIncidents(data: any): Observable<any> {
        return this._httpWrapper.sendRequest('get', this.baseUrl + '/v2/incidents', data);
    }

    getIncidentLogs(data: any): Observable<any> {
        return this._httpWrapper.sendRequest('get', this.baseUrl + '/v2/incident-logs', data);
    }

    getAppFeatures(data: any): Observable<any> {
        const path = this.isSignedIn() ? '/v2/app-features' : '/v2/public/app-features';
        return this._httpWrapper.sendRequest('get', this.baseUrl + path, data);
    }
}
