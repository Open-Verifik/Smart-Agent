const EXPIRED_OTP_CODES = new Set([
  'phoneValidation_has_expired',
  'phone_validation_has_expired',
  'emailValidation_has_expired',
  'email_validation_has_expired',
]);

export interface ResolvedOtpVerifyError {
  errorKey: string | null;
  error: string | null;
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
