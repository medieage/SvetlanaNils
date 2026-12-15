'use client';

import { useActionState } from 'react';
import { updateProfile, type AuthState } from '../actions/auth';

export default function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(updateProfile, {});

  return (
    <form className="auth-form compact" action={formAction}>
      <label className="field">
        <span>Имя</span>
        <input name="name" type="text" required minLength={2} defaultValue={name} autoComplete="name" />
      </label>
      <label className="field">
        <span>E-mail</span>
        <input type="email" defaultValue={email} disabled />
      </label>
      <label className="field">
        <span>Новый пароль (необязательно)</span>
        <input name="password" type="password" minLength={8} autoComplete="new-password" placeholder="Оставьте пустым, если не меняете" />
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="button auth-submit" type="submit" disabled={pending}>
        <span className="button-label">{pending ? 'Сохраняем…' : 'Сохранить'}</span>
        <span className="button-arrow">→</span>
      </button>
    </form>
  );
}
