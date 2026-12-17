import {
  DemoScannerShellComponent,
  FaceGuidedCameraComponent
} from "./chunk-KVCSMACB.js";
import {
  DemoRasterImageComponent
} from "./chunk-DCHTNWCP.js";
import {
  TranslocoModule,
  TranslocoPipe
} from "./chunk-6OLU52GS.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  NgClass,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-H6CGBOPK.js";

// src/app/modules/smart-enroll/demos/shared/demo-capture-panel.component.ts
var _c0 = (a0) => [a0];
var _c1 = (a0) => ({ name: a0 });
function _forTrack0($index, $item) {
  return this.remountKey;
}
function DemoCapturePanelComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function DemoCapturePanelComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle);
  }
}
function DemoCapturePanelComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275pipe(1, "transloco");
    \u0275\u0275elementStart(2, "button", 10);
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_10_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setMode("upload"));
    });
    \u0275\u0275elementStart(3, "span", 11);
    \u0275\u0275text(4, "upload_file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 10);
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_10_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setMode("camera"));
    });
    \u0275\u0275elementStart(9, "span", 11);
    \u0275\u0275text(10, "photo_camera");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "transloco");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(1, 7, "smartEnrollDemos.faceComparison.captureMethodAria"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.captureMode === "upload" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r0.captureMode === "upload");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, "smartEnrollDemos.faceComparison.tabUpload"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.captureMode === "camera" ? "bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white" : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white");
    \u0275\u0275attribute("aria-pressed", ctx_r0.captureMode === "camera");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 11, "smartEnrollDemos.faceComparison.tabCamera"));
  }
}
function DemoCapturePanelComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "app-demo-raster-image", 13);
    \u0275\u0275elementStart(2, "button", 14);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cleared.emit());
    });
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "div", 15)(7, "span", 16)(8, "span", 11);
    \u0275\u0275text(9, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 17);
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_11_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cleared.emit());
    });
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.highlighted ? "border-emerald-500 ring-2 ring-emerald-500/25" : "border-stone-200 dark:border-gray-700");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.previewUrl)("alt", ctx_r0.previewAlt);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(3, 6, "smartEnrollDemos.faceComparison.replacePhoto"));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 8, "smartEnrollDemos.faceComparison.statusCaptured"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(14, 10, "smartEnrollDemos.faceComparison.replacePhoto"), " ");
  }
}
function DemoCapturePanelComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 18);
    \u0275\u0275listener("dragover", function DemoCapturePanelComponent_Conditional_12_Template_label_dragover_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onDragOver($event));
    })("dragleave", function DemoCapturePanelComponent_Conditional_12_Template_label_dragleave_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onDragLeave($event));
    })("drop", function DemoCapturePanelComponent_Conditional_12_Template_label_drop_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onFileDrop($event));
    });
    \u0275\u0275elementStart(1, "div", 19)(2, "span", 20);
    \u0275\u0275text(3, "add_photo_alternate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 22);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 23)(11, "span", 24);
    \u0275\u0275text(12, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "transloco");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 25)(16, "span", 26);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "transloco");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 27);
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_12_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setMode("camera"));
    });
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "transloco");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("for", ctx_r0.fileInputId)("ngClass", ctx_r0.isDragging ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/30" : "border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.uploadTitle || \u0275\u0275pipeBind1(6, 7, "smartEnrollDemos.faceComparison.uploadPrimary"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.uploadHint || \u0275\u0275pipeBind1(9, 9, "smartEnrollDemos.faceComparison.dropzoneHint"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r0.uploadButtonLabel || \u0275\u0275pipeBind1(14, 11, "smartEnrollDemos.common.jpegPngGallery"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r0.cameraFooterText || \u0275\u0275pipeBind1(18, 13, "smartEnrollDemos.faceComparison.cameraSubtitle"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(21, 15, "smartEnrollDemos.faceComparison.tabCamera"), " \u2192 ");
  }
}
function DemoCapturePanelComponent_Conditional_13_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-face-guided-camera", 30);
    \u0275\u0275listener("captured", function DemoCapturePanelComponent_Conditional_13_For_3_Template_app_face_guided_camera_captured_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.captured.emit($event));
    })("captureError", function DemoCapturePanelComponent_Conditional_13_For_3_Template_app_face_guided_camera_captureError_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.captureError.emit($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("fillFrame", true)("hideIdleExplainer", ctx_r0.hideCameraExplainer)("disabled", ctx_r0.disabled)("captureSuccessFeedbackMs", 750);
  }
}
function DemoCapturePanelComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-demo-scanner-shell")(1, "div", 28);
    \u0275\u0275repeaterCreate(2, DemoCapturePanelComponent_Conditional_13_For_3_Template, 1, 4, "app-face-guided-camera", 29, _forTrack0, true);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pureFunction1(0, _c0, ctx_r0.remountKey));
  }
}
function DemoCapturePanelComponent_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275element(1, "app-demo-raster-image", 32);
    \u0275\u0275elementStart(2, "button", 33);
    \u0275\u0275pipe(3, "transloco");
    \u0275\u0275listener("click", function DemoCapturePanelComponent_Conditional_14_For_2_Template_button_click_2_listener() {
      const $index_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.multiPreviewRemoved.emit($index_r7));
    });
    \u0275\u0275elementStart(4, "span", 34);
    \u0275\u0275text(5, "close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const thumb_r8 = ctx.$implicit;
    const $index_r7 = ctx.$index;
    \u0275\u0275advance();
    \u0275\u0275property("src", thumb_r8)("width", 80)("height", 80);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(3, 4, "smartEnrollDemos.common.removeItemAria", \u0275\u0275pureFunction1(7, _c1, $index_r7 + 1)));
  }
}
function DemoCapturePanelComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, DemoCapturePanelComponent_Conditional_14_For_2_Template, 6, 9, "div", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.multiPreviews);
  }
}
var DemoCapturePanelComponent = class _DemoCapturePanelComponent {
  constructor() {
    this.fileInputId = "demo-capture-file";
    this.stepBadge = "01";
    this.title = "";
    this.subtitle = "";
    this.required = false;
    this.uploadTitle = "";
    this.uploadHint = "";
    this.uploadButtonLabel = "";
    this.cameraFooterText = "";
    this.previewUrl = null;
    this.previewAlt = "";
    this.highlighted = false;
    this.disabled = false;
    this.remountKey = 1;
    this.hideCameraExplainer = false;
    this.captureMode = "upload";
    this.multiple = false;
    this.multiPreviews = [];
    this.captureModeChange = new EventEmitter();
    this.filePicked = new EventEmitter();
    this.filesPicked = new EventEmitter();
    this.captured = new EventEmitter();
    this.captureError = new EventEmitter();
    this.cleared = new EventEmitter();
    this.multiPreviewRemoved = new EventEmitter();
    this.isDragging = false;
    this._cdr = inject(ChangeDetectorRef);
  }
  setMode(mode) {
    if (this.captureMode === mode)
      return;
    this.captureMode = mode;
    this.captureModeChange.emit(mode);
    this._cdr.markForCheck();
  }
  onInputChanged(event) {
    const input = event.target;
    const files = Array.from(input.files ?? []);
    if (!files.length)
      return;
    if (this.multiple) {
      this.filesPicked.emit(files);
    } else {
      this.filePicked.emit(files[0]);
    }
    input.value = "";
  }
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!this.disabled && !this.isDragging) {
      this.isDragging = true;
      this._cdr.markForCheck();
    }
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    if (this.isDragging) {
      this.isDragging = false;
      this._cdr.markForCheck();
    }
  }
  onFileDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    if (this.disabled) {
      this._cdr.markForCheck();
      return;
    }
    const imageFiles = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith("image/"));
    if (imageFiles.length) {
      if (this.multiple) {
        this.filesPicked.emit(imageFiles);
      } else {
        this.filePicked.emit(imageFiles[0]);
      }
    }
    this._cdr.markForCheck();
  }
  static {
    this.\u0275fac = function DemoCapturePanelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DemoCapturePanelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DemoCapturePanelComponent, selectors: [["app-demo-capture-panel"]], inputs: { fileInputId: "fileInputId", stepBadge: "stepBadge", title: "title", subtitle: "subtitle", required: "required", uploadTitle: "uploadTitle", uploadHint: "uploadHint", uploadButtonLabel: "uploadButtonLabel", cameraFooterText: "cameraFooterText", previewUrl: "previewUrl", previewAlt: "previewAlt", highlighted: "highlighted", disabled: "disabled", remountKey: "remountKey", hideCameraExplainer: "hideCameraExplainer", captureMode: "captureMode", multiple: "multiple", multiPreviews: "multiPreviews" }, outputs: { captureModeChange: "captureModeChange", filePicked: "filePicked", filesPicked: "filesPicked", captured: "captured", captureError: "captureError", cleared: "cleared", multiPreviewRemoved: "multiPreviewRemoved" }, decls: 16, vars: 10, consts: [[1, "flex", "flex-col", "gap-5", "rounded-2xl", "border", "border-stone-200", "bg-white", "p-5", "sm:p-6", "dark:border-gray-800", "dark:bg-gray-900"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "flex", "items-center", "gap-3"], [1, "inline-flex", "h-8", "w-8", "shrink-0", "items-center", "justify-center", "rounded-full", "bg-stone-900", "text-xs", "font-bold", "text-white", "dark:bg-white", "dark:text-stone-900"], [1, "text-base", "font-semibold", "text-stone-900", "dark:text-white"], ["aria-hidden", "true", 1, "text-red-600", "dark:text-red-400"], [1, "text-xs", "text-stone-500", "dark:text-stone-400"], ["role", "group", 1, "inline-flex", "shrink-0", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "p-1", "dark:border-gray-700", "dark:bg-gray-800"], [1, "flex", "flex-wrap", "gap-2.5", "border-t", "border-stone-100", "pt-4", "dark:border-gray-800"], ["type", "file", "accept", "image/*", 1, "sr-only", 3, "change", "id", "disabled"], ["type", "button", 1, "inline-flex", "min-h-[36px]", "items-center", "gap-1.5", "rounded-lg", "px-3", "py-1.5", "text-xs", "font-semibold", "transition-all", 3, "click", "ngClass"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-base", "leading-none"], [1, "relative", "overflow-hidden", "rounded-xl", "border", "transition-all", "duration-300", "bg-stone-100", "dark:bg-gray-800", 3, "ngClass"], ["className", "w-full max-h-[340px] aspect-[4/3] object-cover", 3, "src", "alt"], ["type", "button", 1, "absolute", "right-3", "top-3", "inline-flex", "h-8", "w-8", "items-center", "justify-center", "rounded-full", "bg-stone-900/75", "text-white", "backdrop-blur-xs", "transition-colors", "hover:bg-stone-900", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-3", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "px-4", "py-2.5", "text-xs", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "inline-flex", "items-center", "gap-1.5", "font-medium", "text-emerald-700", "dark:text-emerald-300"], ["type", "button", 1, "font-semibold", "text-blue-600", "hover:underline", "dark:text-blue-400", 3, "click"], [1, "flex", "flex-col", "items-center", "justify-center", "rounded-xl", "border-2", "border-dashed", "px-6", "py-10", "text-center", "transition-colors", "cursor-pointer", 3, "dragover", "dragleave", "drop", "for", "ngClass"], [1, "mb-3", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-xl", "bg-blue-600/10", "text-blue-600", "dark:text-blue-400"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-2xl"], [1, "text-sm", "font-semibold", "text-stone-900", "dark:text-white"], [1, "mt-1", "max-w-xs", "text-xs", "text-stone-500", "dark:text-stone-400"], [1, "mt-4", "inline-flex", "min-h-[40px]", "items-center", "gap-2", "rounded-xl", "border", "border-stone-300", "bg-white", "px-4", "py-2", "text-xs", "font-semibold", "text-stone-800", "shadow-2xs", "transition-colors", "dark:border-gray-600", "dark:bg-gray-800", "dark:text-white"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-base"], [1, "flex", "items-center", "justify-between", "rounded-xl", "border", "border-stone-200/80", "bg-stone-50", "px-4", "py-3", "text-xs", "dark:border-gray-800", "dark:bg-gray-800/50"], [1, "text-stone-600", "dark:text-stone-300"], ["type", "button", 1, "shrink-0", "font-semibold", "text-blue-600", "hover:underline", "dark:text-blue-400", 3, "click"], [1, "flex", "min-h-0", "flex-1", "flex-col"], [3, "fillFrame", "hideIdleExplainer", "disabled", "captureSuccessFeedbackMs"], [3, "captured", "captureError", "fillFrame", "hideIdleExplainer", "disabled", "captureSuccessFeedbackMs"], [1, "relative", "overflow-hidden", "rounded-xl", "border", "border-stone-200", "bg-stone-100", "dark:border-gray-700", "dark:bg-gray-800"], ["alt", "", "className", "h-20 w-20 object-cover", 3, "src", "width", "height"], ["type", "button", 1, "absolute", "right-1", "top-1", "inline-flex", "h-6", "w-6", "items-center", "justify-center", "rounded-full", "bg-stone-900/75", "text-white", "backdrop-blur-xs", "transition-colors", "hover:bg-stone-900", 3, "click"], ["aria-hidden", "true", 1, "material-symbols-outlined", "text-xs", "leading-none"]], template: function DemoCapturePanelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div")(6, "h3", 4);
        \u0275\u0275text(7);
        \u0275\u0275template(8, DemoCapturePanelComponent_Conditional_8_Template, 2, 0, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, DemoCapturePanelComponent_Conditional_9_Template, 2, 1, "p", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, DemoCapturePanelComponent_Conditional_10_Template, 14, 13, "div", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, DemoCapturePanelComponent_Conditional_11_Template, 15, 12)(12, DemoCapturePanelComponent_Conditional_12_Template, 22, 17)(13, DemoCapturePanelComponent_Conditional_13_Template, 4, 2, "app-demo-scanner-shell")(14, DemoCapturePanelComponent_Conditional_14_Template, 3, 0, "div", 8);
        \u0275\u0275elementStart(15, "input", 9);
        \u0275\u0275listener("change", function DemoCapturePanelComponent_Template_input_change_15_listener($event) {
          return ctx.onInputChanged($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.stepBadge, " ");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.title, " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.required ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.subtitle ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.previewUrl ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.previewUrl ? 11 : ctx.captureMode === "upload" ? 12 : 13);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.multiPreviews.length > 0 ? 14 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("id", ctx.fileInputId)("disabled", ctx.disabled);
        \u0275\u0275attribute("multiple", ctx.multiple ? "" : null);
      }
    }, dependencies: [
      NgClass,
      TranslocoModule,
      TranslocoPipe,
      DemoRasterImageComponent,
      DemoScannerShellComponent,
      FaceGuidedCameraComponent
    ], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DemoCapturePanelComponent, [{
    type: Component,
    args: [{ selector: "app-demo-capture-panel", standalone: true, imports: [
      NgClass,
      TranslocoModule,
      DemoRasterImageComponent,
      DemoScannerShellComponent,
      FaceGuidedCameraComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-3">
            <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white dark:bg-white dark:text-stone-900">
                {{ stepBadge }}
            </span>
            <div>
                <h3 class="text-base font-semibold text-stone-900 dark:text-white">
                    {{ title }}
                    @if (required) {
                        <span class="text-red-600 dark:text-red-400" aria-hidden="true">*</span>
                    }
                </h3>
                @if (subtitle) {
                    <p class="text-xs text-stone-500 dark:text-stone-400">{{ subtitle }}</p>
                }
            </div>
        </div>

        @if (!previewUrl) {
            <div
                role="group"
                [attr.aria-label]="'smartEnrollDemos.faceComparison.captureMethodAria' | transloco"
                class="inline-flex shrink-0 rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-gray-700 dark:bg-gray-800"
            >
                <button
                    type="button"
                    [attr.aria-pressed]="captureMode === 'upload'"
                    (click)="setMode('upload')"
                    class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                    [ngClass]="
                        captureMode === 'upload'
                            ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                    "
                >
                    <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">upload_file</span>
                    <span>{{ 'smartEnrollDemos.faceComparison.tabUpload' | transloco }}</span>
                </button>
                <button
                    type="button"
                    [attr.aria-pressed]="captureMode === 'camera'"
                    (click)="setMode('camera')"
                    class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
                    [ngClass]="
                        captureMode === 'camera'
                            ? 'bg-white text-stone-900 shadow-xs dark:bg-gray-900 dark:text-white'
                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
                    "
                >
                    <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">photo_camera</span>
                    <span>{{ 'smartEnrollDemos.faceComparison.tabCamera' | transloco }}</span>
                </button>
            </div>
        }
    </header>

    @if (previewUrl) {
        <div
            class="relative overflow-hidden rounded-xl border transition-all duration-300 bg-stone-100 dark:bg-gray-800"
            [ngClass]="
                highlighted
                    ? 'border-emerald-500 ring-2 ring-emerald-500/25'
                    : 'border-stone-200 dark:border-gray-700'
            "
        >
            <app-demo-raster-image
                [src]="previewUrl"
                [alt]="previewAlt"
                className="w-full max-h-[340px] aspect-[4/3] object-cover"
            />
            <button
                type="button"
                (click)="cleared.emit()"
                [attr.aria-label]="'smartEnrollDemos.faceComparison.replacePhoto' | transloco"
                class="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-stone-900/75 text-white backdrop-blur-xs transition-colors hover:bg-stone-900"
            >
                <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">close</span>
            </button>
        </div>

        <div class="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-stone-50 px-4 py-2.5 text-xs dark:border-gray-800 dark:bg-gray-800/50">
            <span class="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                <span class="material-symbols-outlined text-base leading-none" aria-hidden="true">check_circle</span>
                {{ 'smartEnrollDemos.faceComparison.statusCaptured' | transloco }}
            </span>
            <button
                type="button"
                (click)="cleared.emit()"
                class="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
                {{ 'smartEnrollDemos.faceComparison.replacePhoto' | transloco }}
            </button>
        </div>
    } @else if (captureMode === 'upload') {
        <label
            [for]="fileInputId"
            class="flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors cursor-pointer"
            [ngClass]="
                isDragging
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30'
                    : 'border-stone-300 bg-stone-50/70 hover:border-blue-500 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-blue-500'
            "
            (dragover)="onDragOver($event)"
            (dragleave)="onDragLeave($event)"
            (drop)="onFileDrop($event)"
        >
            <div class="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400">
                <span class="material-symbols-outlined text-2xl" aria-hidden="true">add_photo_alternate</span>
            </div>
            <span class="text-sm font-semibold text-stone-900 dark:text-white">
                {{ uploadTitle || ('smartEnrollDemos.faceComparison.uploadPrimary' | transloco) }}
            </span>
            <span class="mt-1 max-w-xs text-xs text-stone-500 dark:text-stone-400">
                {{ uploadHint || ('smartEnrollDemos.faceComparison.dropzoneHint' | transloco) }}
            </span>
            <span
                class="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 shadow-2xs transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            >
                <span class="material-symbols-outlined text-base" aria-hidden="true">folder_open</span>
                {{ uploadButtonLabel || ('smartEnrollDemos.common.jpegPngGallery' | transloco) }}
            </span>
        </label>

        <div class="flex items-center justify-between rounded-xl border border-stone-200/80 bg-stone-50 px-4 py-3 text-xs dark:border-gray-800 dark:bg-gray-800/50">
            <span class="text-stone-600 dark:text-stone-300">
                {{ cameraFooterText || ('smartEnrollDemos.faceComparison.cameraSubtitle' | transloco) }}
            </span>
            <button
                type="button"
                (click)="setMode('camera')"
                class="shrink-0 font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
                {{ 'smartEnrollDemos.faceComparison.tabCamera' | transloco }} \u2192
            </button>
        </div>
    } @else {
        <app-demo-scanner-shell>
            <div class="flex min-h-0 flex-1 flex-col">
                @for (_ of [remountKey]; track remountKey) {
                    <app-face-guided-camera
                        [fillFrame]="true"
                        [hideIdleExplainer]="hideCameraExplainer"
                        [disabled]="disabled"
                        [captureSuccessFeedbackMs]="750"
                        (captured)="captured.emit($event)"
                        (captureError)="captureError.emit($event)"
                    />
                }
            </div>
        </app-demo-scanner-shell>
    }

    @if (multiPreviews.length > 0) {
        <div class="flex flex-wrap gap-2.5 border-t border-stone-100 pt-4 dark:border-gray-800">
            @for (thumb of multiPreviews; track $index) {
                <div class="relative overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-gray-700 dark:bg-gray-800">
                    <app-demo-raster-image
                        [src]="thumb"
                        alt=""
                        [width]="80"
                        [height]="80"
                        className="h-20 w-20 object-cover"
                    />
                    <button
                        type="button"
                        (click)="multiPreviewRemoved.emit($index)"
                        [attr.aria-label]="'smartEnrollDemos.common.removeItemAria' | transloco: { name: $index + 1 }"
                        class="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-900/75 text-white backdrop-blur-xs transition-colors hover:bg-stone-900"
                    >
                        <span class="material-symbols-outlined text-xs leading-none" aria-hidden="true">close</span>
                    </button>
                </div>
            }
        </div>
    }

    <input
        [id]="fileInputId"
        type="file"
        accept="image/*"
        [attr.multiple]="multiple ? '' : null"
        class="sr-only"
        [disabled]="disabled"
        (change)="onInputChanged($event)"
    />
</section>
` }]
  }], null, { fileInputId: [{
    type: Input
  }], stepBadge: [{
    type: Input
  }], title: [{
    type: Input
  }], subtitle: [{
    type: Input
  }], required: [{
    type: Input
  }], uploadTitle: [{
    type: Input
  }], uploadHint: [{
    type: Input
  }], uploadButtonLabel: [{
    type: Input
  }], cameraFooterText: [{
    type: Input
  }], previewUrl: [{
    type: Input
  }], previewAlt: [{
    type: Input
  }], highlighted: [{
    type: Input
  }], disabled: [{
    type: Input
  }], remountKey: [{
    type: Input
  }], hideCameraExplainer: [{
    type: Input
  }], captureMode: [{
    type: Input
  }], multiple: [{
    type: Input
  }], multiPreviews: [{
    type: Input
  }], captureModeChange: [{
    type: Output
  }], filePicked: [{
    type: Output
  }], filesPicked: [{
    type: Output
  }], captured: [{
    type: Output
  }], captureError: [{
    type: Output
  }], cleared: [{
    type: Output
  }], multiPreviewRemoved: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DemoCapturePanelComponent, { className: "DemoCapturePanelComponent", filePath: "src/app/modules/smart-enroll/demos/shared/demo-capture-panel.component.ts", lineNumber: 31 });
})();

export {
  DemoCapturePanelComponent
};
//# sourceMappingURL=chunk-YZDGVKLN.js.map
