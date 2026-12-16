// src/app/modules/smart-batch/account-endpoint-access.util.ts
var endpointsNotInAccountCodes = (error) => {
  const message = typeof error === "string" ? error : String(error?.error?.message || error?.message || "");
  const match = message.match(/endpoints_not_in_account\s+(.+)/i);
  return match ? match[1].trim() : null;
};

export {
  endpointsNotInAccountCodes
};
//# sourceMappingURL=chunk-B4JQSWW7.js.map
