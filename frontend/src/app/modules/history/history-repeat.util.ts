import {
    POSTMAN_HISTORY_PREFILL_STORAGE_KEY,
    type PostmanHistoryPrefillPayload,
} from '../postman/postman-history-prefill';
import type { ApiRequest } from './history.service';

/** Leaves a request for the API screen, which opens it with the same data. */
export const rememberHistoryRequest = (
    request: ApiRequest,
    paymentMode: PostmanHistoryPrefillPayload['paymentMode']
): void => {
    const params = request.params && typeof request.params === 'object' ? request.params : {};
    const payload: PostmanHistoryPrefillPayload = {
        v: 1,
        source: 'history',
        code: request.code,
        paramValues: Object.fromEntries(
            Object.entries(params).filter(([key]) => !key.startsWith('_'))
        ),
        paymentMode,
        method: request.method,
        requestId: request._id,
    };
    sessionStorage.setItem(POSTMAN_HISTORY_PREFILL_STORAGE_KEY, JSON.stringify(payload));
};
