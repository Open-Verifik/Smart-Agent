import { describe, expect, it } from 'vitest';
import { resolveOtpVerifyError } from './auth-modal-otp.util';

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
