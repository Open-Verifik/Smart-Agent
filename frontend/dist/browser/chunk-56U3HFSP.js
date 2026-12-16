// src/app/modules/smart-enroll/projects/enrollment-client.util.ts
var VERIFY_STYLE_IDS = ["a", "b", "c", "d", "e", "f"];
var VERIFY_STYLE_LABELS = {
  a: { en: "Forest", es: "Bosque" },
  b: { en: "Editorial", es: "Editorial" },
  c: { en: "Paper", es: "Papel" },
  d: { en: "Vault", es: "B\xF3veda" },
  e: { en: "Porcelain", es: "Porcelana" },
  f: { en: "Notebook", es: "Cuaderno" }
};
var savedVerifyStyle = (value) => {
  const id = String(value || "").trim().toLowerCase();
  return VERIFY_STYLE_IDS.includes(id) ? id : "";
};
var readVerifyStyle = (flow) => {
  const settings = flow?.onboardingSettings;
  return savedVerifyStyle(settings?.verifyStyle || flow?.verifyStyle);
};
var readEnrollmentClient = (flow) => {
  const settings = flow?.onboardingSettings;
  const style = savedVerifyStyle(settings?.verifyStyle || flow?.verifyStyle);
  if (settings?.enrollmentClient === "v2" || Boolean(style))
    return "v2";
  return "legacy";
};
var enrollmentSegment = (client) => client === "v2" ? "verify" : "sign-up";

export {
  VERIFY_STYLE_LABELS,
  savedVerifyStyle,
  readVerifyStyle,
  readEnrollmentClient,
  enrollmentSegment
};
//# sourceMappingURL=chunk-56U3HFSP.js.map
