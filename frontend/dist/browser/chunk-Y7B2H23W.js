// src/app/modules/smart-fleet/fleet-modal-dialog.util.ts
function syncModalDialog(dialog, open) {
  if (!dialog || !dialog.isConnected)
    return;
  if (open && !dialog.open) {
    dialog.showModal();
  } else if (!open && dialog.open) {
    dialog.close();
  }
}
var FleetDialogBackdropTracker = class {
  constructor() {
    this._pressedOutside = false;
  }
  onPointerDown(event, dialog) {
    if (!dialog?.open) {
      this._pressedOutside = false;
      return;
    }
    this._pressedOutside = this._isOutside(event, dialog);
  }
  shouldDismissOnPointerUp(event, dialog) {
    const pressed = this._pressedOutside;
    this._pressedOutside = false;
    if (!pressed || !dialog?.open)
      return false;
    return this._isOutside(event, dialog);
  }
  _isOutside(event, dialog) {
    if (event.target !== dialog)
      return false;
    if (event.clientX === 0 && event.clientY === 0)
      return false;
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  }
};

export {
  syncModalDialog,
  FleetDialogBackdropTracker
};
//# sourceMappingURL=chunk-Y7B2H23W.js.map
