import {
  BehaviorSubject,
  HttpClient,
  Injectable,
  Subject,
  map,
  of,
  setClassMetadata,
  switchMap,
  tap,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-H6CGBOPK.js";

// src/app/layout/common/quick-chat/quick-chat.service.ts
var QuickChatService = class _QuickChatService {
  constructor(_httpClient) {
    this._httpClient = _httpClient;
    this._chat = new BehaviorSubject(null);
    this._chats = new BehaviorSubject(null);
    this._openPanel$ = new Subject();
    this.openPanel$ = this._openPanel$.asObservable();
  }
  get chat$() {
    return this._chat.asObservable();
  }
  get chats$() {
    return this._chats.asObservable();
  }
  /** Open the floating support hub popover on the requested tab or ticket. */
  requestOpenPanel(options) {
    this._openPanel$.next(options ?? {});
  }
  getChats() {
    return of([]).pipe(tap((response) => {
      this._chats.next(response);
    }));
  }
  getChatById(id) {
    return of(null).pipe(map((chat) => {
      this._chat.next(chat);
      return chat;
    }), switchMap((chat) => {
      if (!chat) {
        return throwError(() => new Error("Could not found chat with id of " + id + "!"));
      }
      return of(chat);
    }));
  }
  static {
    this.\u0275fac = function QuickChatService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuickChatService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _QuickChatService, factory: _QuickChatService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickChatService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  QuickChatService
};
//# sourceMappingURL=chunk-V37WPL2Y.js.map
