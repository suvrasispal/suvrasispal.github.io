import { useId, useRef, useState, type FormEvent } from 'react';
import { ApiError, isPreview, messageOf } from '../api/index.ts';
import { checkLogin, checkRegister, PASSWORD_MIN } from '../../shared/validation.ts';
import type { FieldErrors } from '../../shared/types.ts';
import { useShop } from '../state/shop.tsx';

export type AuthMode = 'login' | 'register';
type Field = 'name' | 'email' | 'password';

export function AuthForm({ mode, onMode, onDone }: { mode: AuthMode; onMode(mode: AuthMode): void; onDone?(): void }) {
  const shop = useShop();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failure, setFailure] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const joining = mode === 'register';

  const showErrors = (found: FieldErrors) => {
    setErrors(found);
    const first = (['name', 'email', 'password'] as Field[]).find((f) => found[f]);
    if (first) form.current?.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setFailure('');
    const { errors: found } = joining ? checkRegister(values) : checkLogin(values);
    showErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      if (joining) await shop.register(values);
      else await shop.login({ email: values.email, password: values.password });
      onDone?.();
    } catch (error) {
      if (error instanceof ApiError && Object.keys(error.fields).length) showErrors(error.fields);
      else setFailure(messageOf(error));
      setBusy(false);
    }
  }

  const field = (name: Field, label: string, type: string, autoComplete: string, hint?: string) => {
    const error = errors[name];
    const notes = [error && `${id}-${name}-error`, !error && hint && `${id}-${name}-hint`].filter(Boolean).join(' ');
    return (
      <div className="field">
        <label htmlFor={`${id}-${name}`}>{label}</label>
        <input
          id={`${id}-${name}`}
          name={name}
          type={type}
          autoComplete={autoComplete}
          value={values[name]}
          aria-invalid={Boolean(error)}
          aria-describedby={notes || undefined}
          onChange={(e) => {
            setValues({ ...values, [name]: e.target.value });
            if (error) setErrors({ ...errors, [name]: undefined });
          }}
        />
        {error ? <p className="error" id={`${id}-${name}-error`}>{error}</p> : hint && <p className="soft hint" id={`${id}-${name}-hint`}>{hint}</p>}
      </div>
    );
  };

  return (
    <form ref={form} noValidate onSubmit={submit} className="auth">
      {isPreview && <p className="note">This is a preview. Your account stays in this browser only, so make up a password you don’t use anywhere else.</p>}
      {failure && <p className="failure" role="alert">{failure}</p>}
      {joining && field('name', 'Your name', 'text', 'name')}
      {field('email', 'Email', 'email', 'email')}
      {field('password', 'Password', show ? 'text' : 'password', joining ? 'new-password' : 'current-password', joining ? `At least ${PASSWORD_MIN} characters.` : undefined)}
      <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />Show password</label>
      <button type="submit" className="button" disabled={busy}>{busy ? 'One moment…' : joining ? 'Create account' : 'Sign in'}</button>
      <p>
        {joining ? 'Already have an account? ' : 'New here? '}
        <button
          type="button"
          className="link"
          onClick={() => {
            setErrors({});
            setFailure('');
            onMode(joining ? 'login' : 'register');
          }}
        >
          {joining ? 'Sign in' : 'Create an account'}
        </button>
      </p>
    </form>
  );
}
