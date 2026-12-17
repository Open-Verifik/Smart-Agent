// src/app/core/auth/session-rejection.ts
var STAFF_SESSION_REVOKED = "staff_session_revoked";
function readSessionError(error) {
  if (!error || typeof error !== "object") {
    return {};
  }
  const record = error;
  const status = typeof record.status === "number" ? record.status : void 0;
  const nested = record.error;
  if (nested && typeof nested === "object") {
    const body = nested;
    return {
      status,
      code: typeof body["code"] === "string" ? body["code"] : void 0,
      message: typeof body["message"] === "string" ? body["message"] : void 0,
      resource: typeof body["resource"] === "string" ? body["resource"] : void 0,
      action: typeof body["action"] === "string" ? body["action"] : void 0,
      teamId: typeof body["teamId"] === "string" ? body["teamId"] : void 0,
      teamName: typeof body["teamName"] === "string" ? body["teamName"] : void 0,
      featureCode: typeof body["featureCode"] === "string" ? body["featureCode"] : void 0,
      featureName: typeof body["featureName"] === "string" ? body["featureName"] : void 0,
      restrictedBy: typeof body["restrictedBy"] === "string" ? body["restrictedBy"] : void 0,
      canRequestAccess: body["canRequestAccess"] === true,
      canRequestBoost: body["canRequestBoost"] === true
    };
  }
  return {
    status,
    code: typeof record.code === "string" ? record.code : void 0,
    message: typeof record.message === "string" ? record.message : void 0
  };
}
function isStaffSessionRevoked(error) {
  const body = readSessionError(error);
  return body.status === 401 && body.code === STAFF_SESSION_REVOKED;
}
function isStaffRbacDeniedRejection(error) {
  const body = readSessionError(error);
  return body.status === 403 && body.message === "insufficient_staff_permissions";
}
function isTeamBudgetRejection(error) {
  const body = readSessionError(error);
  return body.status === 403 && (body.message === "team_budget_exceeded" || body.message === "team_feature_budget_exceeded" || body.message === "team_paused");
}
function isEndpointRestrictedRejection(error) {
  const body = readSessionError(error);
  return body.status === 403 && body.message === "endpoint_restricted";
}

export {
  readSessionError,
  isStaffSessionRevoked,
  isStaffRbacDeniedRejection,
  isTeamBudgetRejection,
  isEndpointRestrictedRejection
};
//# sourceMappingURL=chunk-LQZIFUC2.js.map
