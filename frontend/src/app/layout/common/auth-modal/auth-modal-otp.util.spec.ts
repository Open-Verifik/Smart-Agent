import { describe, expect, it } from 'vitest';
import {
  clearPendingOtpSession,
  getPendingOtpSession,
  isPendingOtpWithinCooldown,
  resolveOtpVerifyError,
  savePendingOtpSession,
  shouldRedirectToOtpOnSendError,
} from './auth-modal-otp.util';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('shouldRedirectToOtpOnSendError', () => {
  it('returns true for HTTP 429 and cooldown error codes', () => {
    expect(
      shouldRedirectToOtpOnSendError({
        status: 429,
        error: { message: 'Too many requests. Try again later.' },
      }),
    ).toBe(true);
    expect(
      shouldRedirectToOtpOnSendError({ status: 429, error: { message: 'otp_resend_cooldown' } }),
    ).toBe(true);
    expect(
      shouldRedirectToOtpOnSendError({ status: 409, error: { message: 'otp_recently_sent' } }),
    ).toBe(true);
    expect(
      shouldRedirectToOtpOnSendError({ status: 409, error: { code: 'RATE_LIMIT_EXCEEDED' } }),
    ).toBe(true);
    expect(
      shouldRedirectToOtpOnSendError({
        status: 400,
        error: { message: 'Too many requests. Try again later.' },
      }),
    ).toBe(true);
  });

  it('returns false for non-cooldown errors', () => {
    expect(
      shouldRedirectToOtpOnSendError({ status: 403, error: { message: 'user_not_found' } }),
    ).toBe(false);
    expect(
      shouldRedirectToOtpOnSendError({ status: 409, error: { message: 'invalid_email' } }),
    ).toBe(false);
    expect(shouldRedirectToOtpOnSendError({ status: 500, error: {} })).toBe(false);
    expect(shouldRedirectToOtpOnSendError(null)).toBe(false);
  });
});

describe('pending OTP session storage helpers', () => {
  it('saves, loads, checks cooldown, expires, and clears pending OTP metadata', () => {
    const storage = createMemoryStorage();
    const now = Date.UTC(2026, 11, 23, 14, 47, 31);
    const session = {
      channel: 'email' as const,
      contact: 'Miguel@Verifik.co',
      projectId: 'proj-1',
      validationId: 'val-1',
      sentAt: new Date(now).toISOString(),
      expiresAt: new Date(now + 10 * 60 * 1000).toISOString(),
    };

    savePendingOtpSession(session, storage);

    const loaded = getPendingOtpSession('email', 'miguel@verifik.co', 'proj-1', now + 5_000, storage);
    expect(loaded).toEqual({ ...session, contact: 'miguel@verifik.co' });
    expect(isPendingOtpWithinCooldown(loaded, 2 * 60 * 1000, now + 5_000)).toBe(true);
    expect(isPendingOtpWithinCooldown(loaded, 2 * 60 * 1000, now + 3 * 60 * 1000)).toBe(false);

    // Different contact or channel must not match
    expect(getPendingOtpSession('email', 'other@verifik.co', 'proj-1', now + 5_000, storage)).toBeNull();
    expect(getPendingOtpSession('sms', 'miguel@verifik.co', 'proj-1', now + 5_000, storage)).toBeNull();

    // Expired entry is pruned automatically
    expect(
      getPendingOtpSession('email', 'miguel@verifik.co', 'proj-1', now + 11 * 60 * 1000, storage),
    ).toBeNull();

    // Explicit clear removes active entry
    savePendingOtpSession(session, storage);
    clearPendingOtpSession('email', 'miguel@verifik.co', 'proj-1', storage);
    expect(getPendingOtpSession('email', 'miguel@verifik.co', 'proj-1', now + 5_000, storage)).toBeNull();
  });
});

describe('resolveOtpVerifyError', () => {
  it('maps expired phone and email OTP errors to authModal.errors.otpExpired', () => {
    for (const message of [
      'phoneValidation_has_expired',
      'phone_validation_has_expired',
      'emailValidation_has_expired',
      'email_validation_has_expired',
    ]) {
      expect(resolveOtpVerifyError({ status: 412, error: { message } })).toEqual({
        errorKey: 'authModal.errors.otpExpired',
        error: null,
      });
    }

    expect(
      resolveOtpVerifyError({ status: 412, error: { code: 'phoneValidation_has_expired' } }),
    ).toEqual({
      errorKey: 'authModal.errors.otpExpired',
      error: null,
    });
  });

  it('maps otp_attempts_exceeded and HTTP 429 to a rate-limit message', () => {
    expect(
      resolveOtpVerifyError({ status: 429, error: { message: 'otp_attempts_exceeded' } }),
    ).toEqual({
      errorKey: null,
      error: 'Too many attempts. Please request a new code.',
    });

    expect(resolveOtpVerifyError({ status: 403, error: { message: 'otp_attempts_exceeded' } })).toEqual({
      errorKey: null,
      error: 'Too many attempts. Please request a new code.',
    });

    expect(resolveOtpVerifyError({ status: 429, error: {} })).toEqual({
      errorKey: null,
      error: 'Too many attempts. Please request a new code.',
    });
  });

  it('falls back to Invalid Code for mismatch and generic errors', () => {
    expect(resolveOtpVerifyError({ status: 403, error: { message: 'otp_does_not_match' } })).toEqual({
      errorKey: null,
      error: 'Invalid Code',
    });

    expect(resolveOtpVerifyError({ status: 404, error: { message: 'email_validation_not_found' } })).toEqual({
      errorKey: null,
      error: 'Invalid Code',
    });

    expect(resolveOtpVerifyError(null)).toEqual({
      errorKey: null,
      error: 'Invalid Code',
    });
  });
});
