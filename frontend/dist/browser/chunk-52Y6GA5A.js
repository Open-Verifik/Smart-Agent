import {
  MatIcon,
  MatIconModule
} from "./chunk-UNY3GGBI.js";
import {
  TranslocoDirective,
  TranslocoModule
} from "./chunk-6OLU52GS.js";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from "./chunk-72TCHCHO.js";
import {
  MatButton,
  MatButtonModule
} from "./chunk-DECLK5W6.js";
import {
  Component,
  ViewEncapsulation,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-access/projects/setup/leave-dialog/smart-access-leave-dialog.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function SmartAccessLeaveDialogComponent_ng_container_0_For_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("recommended")));
  }
}
function SmartAccessLeaveDialogComponent_ng_container_0_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function SmartAccessLeaveDialogComponent_ng_container_0_For_14_Template_button_click_0_listener() {
      const choice_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.select(choice_r3.id));
    });
    \u0275\u0275elementStart(1, "span", 20)(2, "mat-icon");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 21)(5, "span", 22)(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, SmartAccessLeaveDialogComponent_ng_container_0_For_14_Conditional_8_Template, 2, 1, "small");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 23);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 24)(12, "span")(13, "mat-icon");
    \u0275\u0275text(14, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span")(17, "mat-icon");
    \u0275\u0275text(18, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span")(21, "mat-icon");
    \u0275\u0275text(22, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "mat-icon", 25);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const choice_r3 = ctx.$implicit;
    const t_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("leave-option--selected", ctx_r3.selected() === choice_r3.id);
    \u0275\u0275attribute("aria-checked", ctx_r3.selected() === choice_r3.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(choice_r3.icon);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + choice_r3.id + ".title")));
    \u0275\u0275advance();
    \u0275\u0275conditional(choice_r3.recommended ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", t_r5(ctx_r3.key("options." + choice_r3.id + ".body")), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", t_r5(ctx_r3.key("options." + choice_r3.id + ".benefit1")), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5(ctx_r3.key("options." + choice_r3.id + ".benefit2")), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", t_r5(ctx_r3.key("options." + choice_r3.id + ".benefit3")), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.selected() === choice_r3.id ? "check_circle" : "radio_button_unchecked", " ");
  }
}
function SmartAccessLeaveDialogComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 2)(3, "section", 3)(4, "div", 4)(5, "span");
    \u0275\u0275text(6, "01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div")(8, "h3");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 5);
    \u0275\u0275repeaterCreate(13, SmartAccessLeaveDialogComponent_ng_container_0_For_14_Template, 26, 11, "button", 6, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "aside", 7)(16, "div", 8)(17, "span");
    \u0275\u0275text(18, "02");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div")(20, "h3");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 9)(25, "div", 10)(26, "mat-icon");
    \u0275\u0275text(27, "edit_note");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "span", 11)(31, "mat-icon");
    \u0275\u0275text(32, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 12)(34, "mat-icon");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "span", 11)(39, "mat-icon");
    \u0275\u0275text(40, "arrow_forward");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 13)(42, "mat-icon");
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "span");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 14)(47, "span", 15);
    \u0275\u0275text(48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "h4");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "p");
    \u0275\u0275text(52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 16)(54, "mat-icon");
    \u0275\u0275text(55, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "span");
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(58, "footer", 17)(59, "button", 18);
    \u0275\u0275listener("click", function SmartAccessLeaveDialogComponent_ng_container_0_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirm());
    });
    \u0275\u0275text(60);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("chooseTitle")));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("chooseHelp")));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", t_r5(ctx_r3.key("chooseTitle")));
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.choices);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("howTitle")));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("howHelp")));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("flowEntered")));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.selected() === "save" ? "save" : ctx_r3.selected() === "discard" ? "logout" : "undo");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".title")));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.outcomeIcon(ctx_r3.selected()));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".flowOutcome")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("selectedPath")));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".howTitle")));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".howBody")));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".result")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", t_r5(ctx_r3.key("options." + ctx_r3.selected() + ".title")), " ");
  }
}
var SmartAccessLeaveDialogComponent = class _SmartAccessLeaveDialogComponent {
  constructor() {
    this._dialogRef = inject(MatDialogRef);
    this._data = inject(MAT_DIALOG_DATA, { optional: true });
    this.i18nPrefix = this._data?.i18nPrefix || "smartAccessProjects.setup.leave";
    this.choices = [
      { id: "save", icon: "save", recommended: true },
      { id: "discard", icon: "logout", recommended: false },
      { id: "cancel", icon: "undo", recommended: false }
    ];
    this.selected = signal("save");
  }
  key(path) {
    return `${this.i18nPrefix}.${path}`;
  }
  select(id) {
    this.selected.set(id);
  }
  outcomeIcon(id) {
    if (id === "save")
      return "inventory_2";
    if (id === "discard")
      return "delete_outline";
    return "edit";
  }
  confirm() {
    this._dialogRef.close(this.selected());
  }
  static {
    this.\u0275fac = function SmartAccessLeaveDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SmartAccessLeaveDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SmartAccessLeaveDialogComponent, selectors: [["smart-access-leave-dialog"]], decls: 1, vars: 0, consts: [[4, "transloco"], [1, "leave-dialog"], [1, "leave-decision"], [1, "leave-choices"], [1, "section-heading"], ["role", "radiogroup", 1, "leave-options"], ["type", "button", "role", "radio", 1, "leave-option", 3, "leave-option--selected"], ["aria-live", "polite", 1, "leave-explainer"], [1, "section-heading", "section-heading--light"], [1, "leave-flow"], [1, "leave-flow__node"], [1, "leave-flow__line"], [1, "leave-flow__node", "leave-flow__node--mid"], [1, "leave-flow__node", "leave-flow__node--outcome"], [1, "leave-result"], [1, "leave-result__label"], [1, "leave-result__note"], [1, "leave-footer"], ["mat-flat-button", "", "type", "button", 1, "leave-footer__confirm", 3, "click"], ["type", "button", "role", "radio", 1, "leave-option", 3, "click"], [1, "leave-option__icon"], [1, "leave-option__content"], [1, "leave-option__title"], [1, "leave-option__body"], [1, "leave-option__benefits"], [1, "leave-option__check"]], template: function SmartAccessLeaveDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SmartAccessLeaveDialogComponent_ng_container_0_Template, 61, 15, "ng-container", 0);
      }
    }, dependencies: [MatDialogModule, MatButtonModule, MatButton, MatIconModule, MatIcon, TranslocoModule, TranslocoDirective], styles: ["/* src/app/modules/smart-access/projects/setup/leave-dialog/smart-access-leave-dialog.component.scss */\n.smart-access-leave-dialog-panel.cdk-overlay-pane {\n  max-width: min(920px, 96vw) !important;\n}\n.smart-access-leave-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1.5rem;\n}\n.smart-access-leave-dialog-panel .mat-mdc-dialog-surface {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1.5rem !important;\n  background: #fff !important;\n  max-height: min(92vh, 860px);\n}\n.leave-dialog {\n  display: flex;\n  max-height: min(92vh, 860px);\n  flex-direction: column;\n  overflow: hidden;\n  background: #fff;\n}\n.leave-decision {\n  display: grid;\n  flex: 1 1 auto;\n  grid-template-columns: minmax(0, 1.08fr) minmax(16rem, 0.92fr);\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.leave-choices,\n.leave-explainer {\n  padding: 1.35rem 1.35rem 1.15rem;\n}\n.leave-explainer {\n  background: #1c1917;\n  color: #fff;\n}\n.section-heading {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n  margin-bottom: 1rem;\n}\n.section-heading > span {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #292524;\n  color: #fff;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.section-heading h3 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.95rem;\n  font-weight: 680;\n  letter-spacing: -0.015em;\n}\n.section-heading p {\n  margin: 0.25rem 0 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.section-heading--light > span {\n  background: #fff;\n  color: #1c1917;\n}\n.section-heading--light h3 {\n  color: #fff;\n}\n.section-heading--light p {\n  color: #a8a29e;\n}\n.leave-options {\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n}\n.leave-option {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: flex-start;\n  gap: 0.85rem;\n  width: 100%;\n  padding: 0.95rem 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n  color: #292524;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    background-color 160ms ease;\n}\n.leave-option:hover {\n  border-color: #a8a29e;\n  background: #fff;\n}\n.leave-option:focus-visible {\n  outline: 3px solid rgba(59, 130, 246, 0.35);\n  outline-offset: 2px;\n}\n.leave-option--selected {\n  border-color: #292524;\n  background: #fff;\n  box-shadow: inset 0 0 0 1px #292524, 0 8px 22px rgba(28, 25, 23, 0.06);\n}\n.leave-option__icon {\n  display: grid;\n  width: 2.4rem;\n  height: 2.4rem;\n  place-items: center;\n  border-radius: 0.75rem;\n  background: #e7e5e4;\n  color: #44403c;\n}\n.leave-option__icon mat-icon {\n  width: 1.2rem;\n  height: 1.2rem;\n  font-size: 1.2rem;\n}\n.leave-option--selected .leave-option__icon {\n  background: #292524;\n  color: #fff;\n}\n.leave-option__content,\n.leave-option__benefits,\n.leave-option__benefits span,\n.leave-option__title {\n  display: flex;\n}\n.leave-option__content,\n.leave-option__benefits {\n  flex-direction: column;\n}\n.leave-option__title {\n  align-items: center;\n  gap: 0.5rem;\n}\n.leave-option__title strong {\n  font-size: 0.88rem;\n  font-weight: 680;\n}\n.leave-option__title small {\n  padding: 0.18rem 0.42rem;\n  border-radius: 999px;\n  background: #e7e5e4;\n  color: #57534e;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.leave-option__body {\n  margin-top: 0.3rem;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.leave-option__benefits {\n  gap: 0.25rem;\n  margin-top: 0.65rem;\n  color: #57534e;\n  font-size: 0.66rem;\n}\n.leave-option__benefits span {\n  align-items: center;\n  gap: 0.35rem;\n}\n.leave-option__benefits mat-icon {\n  width: 0.85rem;\n  height: 0.85rem;\n  color: #166534;\n  font-size: 0.85rem;\n}\n.leave-option__check {\n  width: 1.2rem;\n  height: 1.2rem;\n  color: #a8a29e;\n  font-size: 1.2rem;\n}\n.leave-option--selected .leave-option__check {\n  color: #166534;\n}\n.leave-flow {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr auto 1fr;\n  align-items: center;\n  gap: 0.35rem;\n  margin: 1.15rem 0 1.25rem;\n}\n.leave-flow__node {\n  display: flex;\n  min-width: 0;\n  min-height: 4.6rem;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  padding: 0.5rem;\n  border: 1px solid #44403c;\n  border-radius: 0.8rem;\n  background: #292524;\n  text-align: center;\n}\n.leave-flow__node mat-icon {\n  width: 1.15rem;\n  height: 1.15rem;\n  color: #d6d3d1;\n  font-size: 1.15rem;\n}\n.leave-flow__node span {\n  color: #d6d3d1;\n  font-size: 0.62rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.leave-flow__node--mid {\n  border-color: #57534e;\n  background: #44403c;\n}\n.leave-flow__node--outcome {\n  border-color: #a8a29e;\n  background: #fff;\n}\n.leave-flow__node--outcome mat-icon,\n.leave-flow__node--outcome span {\n  color: #1c1917;\n}\n.leave-flow__line {\n  color: #78716c;\n}\n.leave-flow__line mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.leave-result {\n  padding-top: 1rem;\n  border-top: 1px solid #44403c;\n}\n.leave-result h4 {\n  margin: 0.35rem 0 0;\n  color: #fff;\n  font-size: 1rem;\n  font-weight: 650;\n}\n.leave-result > p {\n  margin: 0.5rem 0 0;\n  color: #a8a29e;\n  font-size: 0.72rem;\n  line-height: 1.55;\n}\n.leave-result__label {\n  color: #78716c;\n  font-size: 0.6rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.leave-result__note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  margin-top: 0.9rem;\n  padding: 0.75rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.75rem;\n  background: #292524;\n  color: #d6d3d1;\n  font-size: 0.68rem;\n  line-height: 1.45;\n}\n.leave-result__note mat-icon {\n  flex: 0 0 auto;\n  width: 1rem;\n  height: 1rem;\n  color: #d6d3d1;\n  font-size: 1rem;\n}\n.leave-footer {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex: 0 0 auto;\n  justify-content: flex-end;\n  padding: 0.85rem 1.35rem 1.1rem;\n  border-top: 1px solid #e7e5e4;\n  background: #fff;\n}\n.leave-footer__confirm.mat-mdc-unelevated-button {\n  border-radius: 999px !important;\n  background-color: #292524 !important;\n  color: #fff !important;\n}\n@media (max-width: 800px) {\n  .leave-decision {\n    grid-template-columns: 1fr;\n  }\n  .leave-flow {\n    grid-template-columns: 1fr;\n    justify-items: center;\n  }\n  .leave-flow__line {\n    transform: rotate(90deg);\n  }\n}\n/*# sourceMappingURL=smart-access-leave-dialog.component.css.map */\n"], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SmartAccessLeaveDialogComponent, [{
    type: Component,
    args: [{ selector: "smart-access-leave-dialog", standalone: true, imports: [MatDialogModule, MatButtonModule, MatIconModule, TranslocoModule], encapsulation: ViewEncapsulation.None, template: `<ng-container *transloco="let t">
    <div class="leave-dialog">
        <div class="leave-decision">
            <section class="leave-choices">
                <div class="section-heading">
                    <span>01</span>
                    <div>
                        <h3>{{ t(key('chooseTitle')) }}</h3>
                        <p>{{ t(key('chooseHelp')) }}</p>
                    </div>
                </div>

                <div class="leave-options" role="radiogroup" [attr.aria-label]="t(key('chooseTitle'))">
                    @for (choice of choices; track choice.id) {
                        <button
                            type="button"
                            role="radio"
                            class="leave-option"
                            [class.leave-option--selected]="selected() === choice.id"
                            [attr.aria-checked]="selected() === choice.id"
                            (click)="select(choice.id)"
                        >
                            <span class="leave-option__icon">
                                <mat-icon>{{ choice.icon }}</mat-icon>
                            </span>
                            <span class="leave-option__content">
                                <span class="leave-option__title">
                                    <strong>{{ t(key('options.' + choice.id + '.title')) }}</strong>
                                    @if (choice.recommended) {
                                        <small>{{ t(key('recommended')) }}</small>
                                    }
                                </span>
                                <span class="leave-option__body">
                                    {{ t(key('options.' + choice.id + '.body')) }}
                                </span>
                                <span class="leave-option__benefits">
                                    <span>
                                        <mat-icon>check</mat-icon>
                                        {{ t(key('options.' + choice.id + '.benefit1')) }}
                                    </span>
                                    <span>
                                        <mat-icon>check</mat-icon>
                                        {{ t(key('options.' + choice.id + '.benefit2')) }}
                                    </span>
                                    <span>
                                        <mat-icon>check</mat-icon>
                                        {{ t(key('options.' + choice.id + '.benefit3')) }}
                                    </span>
                                </span>
                            </span>
                            <mat-icon class="leave-option__check">
                                {{ selected() === choice.id ? 'check_circle' : 'radio_button_unchecked' }}
                            </mat-icon>
                        </button>
                    }
                </div>
            </section>

            <aside class="leave-explainer" aria-live="polite">
                <div class="section-heading section-heading--light">
                    <span>02</span>
                    <div>
                        <h3>{{ t(key('howTitle')) }}</h3>
                        <p>{{ t(key('howHelp')) }}</p>
                    </div>
                </div>

                <div class="leave-flow">
                    <div class="leave-flow__node">
                        <mat-icon>edit_note</mat-icon>
                        <span>{{ t(key('flowEntered')) }}</span>
                    </div>
                    <span class="leave-flow__line"><mat-icon>arrow_forward</mat-icon></span>
                    <div class="leave-flow__node leave-flow__node--mid">
                        <mat-icon>{{ selected() === 'save' ? 'save' : selected() === 'discard' ? 'logout' : 'undo' }}</mat-icon>
                        <span>{{ t(key('options.' + selected() + '.title')) }}</span>
                    </div>
                    <span class="leave-flow__line"><mat-icon>arrow_forward</mat-icon></span>
                    <div class="leave-flow__node leave-flow__node--outcome">
                        <mat-icon>{{ outcomeIcon(selected()) }}</mat-icon>
                        <span>{{ t(key('options.' + selected() + '.flowOutcome')) }}</span>
                    </div>
                </div>

                <div class="leave-result">
                    <span class="leave-result__label">{{ t(key('selectedPath')) }}</span>
                    <h4>{{ t(key('options.' + selected() + '.howTitle')) }}</h4>
                    <p>{{ t(key('options.' + selected() + '.howBody')) }}</p>
                    <div class="leave-result__note">
                        <mat-icon>info</mat-icon>
                        <span>{{ t(key('options.' + selected() + '.result')) }}</span>
                    </div>
                </div>
            </aside>
        </div>

        <footer class="leave-footer">
            <button mat-flat-button type="button" class="leave-footer__confirm" (click)="confirm()">
                {{ t(key('options.' + selected() + '.title')) }}
            </button>
        </footer>
    </div>
</ng-container>
`, styles: ["/* src/app/modules/smart-access/projects/setup/leave-dialog/smart-access-leave-dialog.component.scss */\n.smart-access-leave-dialog-panel.cdk-overlay-pane {\n  max-width: min(920px, 96vw) !important;\n}\n.smart-access-leave-dialog-panel .mat-mdc-dialog-container {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1.5rem;\n}\n.smart-access-leave-dialog-panel .mat-mdc-dialog-surface {\n  padding: 0 !important;\n  overflow: hidden;\n  border-radius: 1.5rem !important;\n  background: #fff !important;\n  max-height: min(92vh, 860px);\n}\n.leave-dialog {\n  display: flex;\n  max-height: min(92vh, 860px);\n  flex-direction: column;\n  overflow: hidden;\n  background: #fff;\n}\n.leave-decision {\n  display: grid;\n  flex: 1 1 auto;\n  grid-template-columns: minmax(0, 1.08fr) minmax(16rem, 0.92fr);\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.leave-choices,\n.leave-explainer {\n  padding: 1.35rem 1.35rem 1.15rem;\n}\n.leave-explainer {\n  background: #1c1917;\n  color: #fff;\n}\n.section-heading {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.8rem;\n  margin-bottom: 1rem;\n}\n.section-heading > span {\n  display: grid;\n  flex: 0 0 1.8rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  place-items: center;\n  border-radius: 999px;\n  background: #292524;\n  color: #fff;\n  font-size: 0.62rem;\n  font-weight: 750;\n}\n.section-heading h3 {\n  margin: 0;\n  color: #292524;\n  font-size: 0.95rem;\n  font-weight: 680;\n  letter-spacing: -0.015em;\n}\n.section-heading p {\n  margin: 0.25rem 0 0;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.section-heading--light > span {\n  background: #fff;\n  color: #1c1917;\n}\n.section-heading--light h3 {\n  color: #fff;\n}\n.section-heading--light p {\n  color: #a8a29e;\n}\n.leave-options {\n  display: flex;\n  flex-direction: column;\n  gap: 0.7rem;\n}\n.leave-option {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: flex-start;\n  gap: 0.85rem;\n  width: 100%;\n  padding: 0.95rem 1rem;\n  border: 1px solid #e7e5e4;\n  border-radius: 1rem;\n  background: #fafaf9;\n  color: #292524;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    border-color 160ms ease,\n    box-shadow 160ms ease,\n    background-color 160ms ease;\n}\n.leave-option:hover {\n  border-color: #a8a29e;\n  background: #fff;\n}\n.leave-option:focus-visible {\n  outline: 3px solid rgba(59, 130, 246, 0.35);\n  outline-offset: 2px;\n}\n.leave-option--selected {\n  border-color: #292524;\n  background: #fff;\n  box-shadow: inset 0 0 0 1px #292524, 0 8px 22px rgba(28, 25, 23, 0.06);\n}\n.leave-option__icon {\n  display: grid;\n  width: 2.4rem;\n  height: 2.4rem;\n  place-items: center;\n  border-radius: 0.75rem;\n  background: #e7e5e4;\n  color: #44403c;\n}\n.leave-option__icon mat-icon {\n  width: 1.2rem;\n  height: 1.2rem;\n  font-size: 1.2rem;\n}\n.leave-option--selected .leave-option__icon {\n  background: #292524;\n  color: #fff;\n}\n.leave-option__content,\n.leave-option__benefits,\n.leave-option__benefits span,\n.leave-option__title {\n  display: flex;\n}\n.leave-option__content,\n.leave-option__benefits {\n  flex-direction: column;\n}\n.leave-option__title {\n  align-items: center;\n  gap: 0.5rem;\n}\n.leave-option__title strong {\n  font-size: 0.88rem;\n  font-weight: 680;\n}\n.leave-option__title small {\n  padding: 0.18rem 0.42rem;\n  border-radius: 999px;\n  background: #e7e5e4;\n  color: #57534e;\n  font-size: 0.58rem;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.leave-option__body {\n  margin-top: 0.3rem;\n  color: #78716c;\n  font-size: 0.72rem;\n  line-height: 1.45;\n}\n.leave-option__benefits {\n  gap: 0.25rem;\n  margin-top: 0.65rem;\n  color: #57534e;\n  font-size: 0.66rem;\n}\n.leave-option__benefits span {\n  align-items: center;\n  gap: 0.35rem;\n}\n.leave-option__benefits mat-icon {\n  width: 0.85rem;\n  height: 0.85rem;\n  color: #166534;\n  font-size: 0.85rem;\n}\n.leave-option__check {\n  width: 1.2rem;\n  height: 1.2rem;\n  color: #a8a29e;\n  font-size: 1.2rem;\n}\n.leave-option--selected .leave-option__check {\n  color: #166534;\n}\n.leave-flow {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr auto 1fr;\n  align-items: center;\n  gap: 0.35rem;\n  margin: 1.15rem 0 1.25rem;\n}\n.leave-flow__node {\n  display: flex;\n  min-width: 0;\n  min-height: 4.6rem;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n  padding: 0.5rem;\n  border: 1px solid #44403c;\n  border-radius: 0.8rem;\n  background: #292524;\n  text-align: center;\n}\n.leave-flow__node mat-icon {\n  width: 1.15rem;\n  height: 1.15rem;\n  color: #d6d3d1;\n  font-size: 1.15rem;\n}\n.leave-flow__node span {\n  color: #d6d3d1;\n  font-size: 0.62rem;\n  font-weight: 600;\n  line-height: 1.3;\n}\n.leave-flow__node--mid {\n  border-color: #57534e;\n  background: #44403c;\n}\n.leave-flow__node--outcome {\n  border-color: #a8a29e;\n  background: #fff;\n}\n.leave-flow__node--outcome mat-icon,\n.leave-flow__node--outcome span {\n  color: #1c1917;\n}\n.leave-flow__line {\n  color: #78716c;\n}\n.leave-flow__line mat-icon {\n  width: 1rem;\n  height: 1rem;\n  font-size: 1rem;\n}\n.leave-result {\n  padding-top: 1rem;\n  border-top: 1px solid #44403c;\n}\n.leave-result h4 {\n  margin: 0.35rem 0 0;\n  color: #fff;\n  font-size: 1rem;\n  font-weight: 650;\n}\n.leave-result > p {\n  margin: 0.5rem 0 0;\n  color: #a8a29e;\n  font-size: 0.72rem;\n  line-height: 1.55;\n}\n.leave-result__label {\n  color: #78716c;\n  font-size: 0.6rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n.leave-result__note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.55rem;\n  margin-top: 0.9rem;\n  padding: 0.75rem 0.85rem;\n  border: 1px solid #44403c;\n  border-radius: 0.75rem;\n  background: #292524;\n  color: #d6d3d1;\n  font-size: 0.68rem;\n  line-height: 1.45;\n}\n.leave-result__note mat-icon {\n  flex: 0 0 auto;\n  width: 1rem;\n  height: 1rem;\n  color: #d6d3d1;\n  font-size: 1rem;\n}\n.leave-footer {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex: 0 0 auto;\n  justify-content: flex-end;\n  padding: 0.85rem 1.35rem 1.1rem;\n  border-top: 1px solid #e7e5e4;\n  background: #fff;\n}\n.leave-footer__confirm.mat-mdc-unelevated-button {\n  border-radius: 999px !important;\n  background-color: #292524 !important;\n  color: #fff !important;\n}\n@media (max-width: 800px) {\n  .leave-decision {\n    grid-template-columns: 1fr;\n  }\n  .leave-flow {\n    grid-template-columns: 1fr;\n    justify-items: center;\n  }\n  .leave-flow__line {\n    transform: rotate(90deg);\n  }\n}\n/*# sourceMappingURL=smart-access-leave-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SmartAccessLeaveDialogComponent, { className: "SmartAccessLeaveDialogComponent", filePath: "src/app/modules/smart-access/projects/setup/leave-dialog/smart-access-leave-dialog.component.ts", lineNumber: 23 });
})();

export {
  SmartAccessLeaveDialogComponent
};
//# sourceMappingURL=chunk-52Y6GA5A.js.map
