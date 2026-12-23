const EXPIRED_OTP_CODES = new Set([
  'phoneValidation_has_expired',
  'phone_validation_has_expired',
  'emailValidation_has_expired',
  'email_validation_has_expired',
]);

const OTP_SEND_COOLDOWN_CODES = new Set([
  'otp_recently_sent',
  'otp_resend_cooldown',
  'RATE_LIMIT_EXCEEDED',
]);

export const PENDING_OTP_STORAGE_KEY = 'verifik_pending_otp_v1';

export type OtpChannel = 'email' | 'sms' | 'whatsapp';

export interface PendingOtpSession {
  channel: OtpChannel;
  contact: string;
  projectId: string;
  validationId: string | null;
  expiresAt: string;
  sentAt: string;
}

export interface ResolvedOtpVerifyError {
  errorKey: string | null;
  error: string | null;
}

/**
 * Returns true when an OTP send failure is caused by rate limiting or resend cooldown
 * (HTTP 429, `otp_resend_cooldown`, `otp_recently_sent`, or `RATE_LIMIT_EXCEEDED`),
 * meaning the user should be routed directly to the OTP entry screen instead of hitting a wall.
 */
export function shouldRedirectToOtpOnSendError(err: any): boolean {
  if (!err) return false;
  if (err.status === 429) return true;

  const message = String(err?.error?.message || '').trim();
  const code = String(err?.error?.code || '').trim();

  return (
    OTP_SEND_COOLDOWN_CODES.has(message) ||
    OTP_SEND_COOLDOWN_CODES.has(code) ||
    /too many requests/i.test(message)
  );
}

/**
 * Maps backend OTP validation errors to user-facing translation keys or messages.
 */
export function resolveOtpVerifyError(err: any): ResolvedOtpVerifyError {
  const code = String(err?.error?.message || err?.error?.code || '').trim();

  if (EXPIRED_OTP_CODES.has(code)) {
    return { errorKey: 'authModal.errors.otpExpired', error: null };
  }

  if (code === 'otp_attempts_exceeded' || err?.status === 429) {
    return { errorKey: null, error: 'Too many attempts. Please request a new code.' };
  }

  return { errorKey: null, error: 'Invalid Code' };
}

function buildPendingOtpKey(channel: OtpChannel, contact: string, projectId: string): string {
  return `${channel}:${projectId}:${contact.trim().toLowerCase()}`;
}

function readPendingOtpMap(storage: Storage | null): Record<string, PendingOtpSession> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(PENDING_OTP_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function writePendingOtpMap(storage: Storage | null, map: Record<string, PendingOtpSession>): void {
  if (!storage) return;
  try {
    if (Object.keys(map).length === 0) {
      storage.removeItem(PENDING_OTP_STORAGE_KEY);
    } else {
      storage.setItem(PENDING_OTP_STORAGE_KEY, JSON.stringify(map));
    }
  } catch {
    // Ignore storage quota or private-browsing failures.
  }
}

function defaultStorage(): Storage | null {
  try {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  } catch {
    return null;
  }
}

/**
 * Stores non-sensitive pending OTP metadata (never the code itself) so clicking Back
 * and Continue or reloading the page returns cleanly to the OTP input screen.
 */
export function savePendingOtpSession(
  session: PendingOtpSession,
  storage: Storage | null = defaultStorage(),
): void {
  const map = readPendingOtpMap(storage);
  const key = buildPendingOtpKey(session.channel, session.contact, session.projectId);
  map[key] = {
    ...session,
    contact: session.contact.trim().toLowerCase(),
  };
  writePendingOtpMap(storage, map);
}

/**
 * Loads an unexpired pending OTP session for the given channel/contact/project.
 * Prunes expired entries automatically.
 */
export function getPendingOtpSession(
  channel: OtpChannel,
  contact: string,
  projectId: string,
  nowMs: number = Date.now(),
  storage: Storage | null = defaultStorage(),
): PendingOtpSession | null {
  if (!contact.trim()) return null;
  const map = readPendingOtpMap(storage);
  const key = buildPendingOtpKey(channel, contact, projectId);
  const entry = map[key];
  if (!entry) return null;

  const expiresMs = new Date(entry.expiresAt).getTime();
  if (!Number.isFinite(expiresMs) || expiresMs <= nowMs) {
    delete map[key];
    writePendingOtpMap(storage, map);
    return null;
  }

  return entry;
}

/**
 * Removes stored pending OTP metadata after successful verification.
 */
export function clearPendingOtpSession(
  channel: OtpChannel,
  contact: string,
  projectId: string,
  storage: Storage | null = defaultStorage(),
): void {
  if (!contact.trim()) return;
  const map = readPendingOtpMap(storage);
  const key = buildPendingOtpKey(channel, contact, projectId);
  if (key in map) {
    delete map[key];
    writePendingOtpMap(storage, map);
  }
}

/**
 * Computes whether a stored pending OTP session is still inside its resend cooldown window.
 */
export function isPendingOtpWithinCooldown(
  session: PendingOtpSession | null,
  cooldownMs: number,
  nowMs: number = Date.now(),
): boolean {
  if (!session) return false;
  const sentMs = new Date(session.sentAt).getTime();
  if (!Number.isFinite(sentMs)) return false;
  return sentMs + cooldownMs > nowMs;
}
