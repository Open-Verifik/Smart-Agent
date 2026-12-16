// src/app/modules/settings/utils/settings-business-user.util.ts
var getVerifikAccount = () => {
  try {
    const raw = localStorage.getItem("verifik_account");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
var getBusinessUserClientId = (user) => {
  const verifikAccount = getVerifikAccount();
  if (verifikAccount?._id) {
    return verifikAccount._id;
  }
  const rec = user;
  return rec?.["_id"];
};
var getSettingsUser = (fallbackUser) => {
  const verifikAccount = getVerifikAccount();
  if (verifikAccount?._id) {
    return verifikAccount;
  }
  return fallbackUser ?? null;
};

export {
  getVerifikAccount,
  getBusinessUserClientId,
  getSettingsUser
};
//# sourceMappingURL=chunk-RFTILOXP.js.map
