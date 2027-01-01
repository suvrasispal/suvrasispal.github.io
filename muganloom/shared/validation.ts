// The same rules run in the form (quick feedback) and on the server (the real check).
import type { FieldErrors, LoginInput, RegisterInput } from './types.ts';

export const PASSWORD_MIN = 10;
const PASSWORD_MAX = 200;

export const normaliseEmail = (email: unknown) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

function emailError(email: string): string | undefined {
  if (!email) return 'Enter your email address.';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return 'Enter a full email address, like name@example.com.';
}

export function checkRegister(input: Partial<Record<keyof RegisterInput, unknown>>): { value: RegisterInput; errors: FieldErrors } {
  const value = {
    name: typeof input.name === 'string' ? input.name.trim().replace(/\s+/g, ' ') : '',
    email: normaliseEmail(input.email),
    password: typeof input.password === 'string' ? input.password : '',
  };
  const errors: FieldErrors = {};
  if (!value.name) errors.name = 'Enter your name.';
  else if (value.name.length > 80) errors.name = 'Use 80 characters or fewer.';
  const email = emailError(value.email);
  if (email) errors.email = email;
  if (!value.password) errors.password = 'Choose a password.';
  else if (value.password.length < PASSWORD_MIN) errors.password = `Use at least ${PASSWORD_MIN} characters.`;
  else if (value.password.length > PASSWORD_MAX) errors.password = `Use ${PASSWORD_MAX} characters or fewer.`;
  else if (value.password.toLowerCase() === value.email) errors.password = 'Your password can’t be your email address.';
  return { value, errors };
}

export function checkLogin(input: Partial<Record<keyof LoginInput, unknown>>): { value: LoginInput; errors: FieldErrors } {
  const value = { email: normaliseEmail(input.email), password: typeof input.password === 'string' ? input.password : '' };
  const errors: FieldErrors = {};
  const email = emailError(value.email);
  if (email) errors.email = email;
  if (!value.password) errors.password = 'Enter your password.';
  return { value, errors };
}
