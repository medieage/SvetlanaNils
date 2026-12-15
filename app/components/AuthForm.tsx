'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { login, register, type AuthState } from '../actions/auth';

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const action = mode === 'login' ? login : register;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(action, {});

  return (
    <form className="auth-form" action={formAction}>
      <div className="section-label">{mode === 'login' ? 'С В О Д' : 'Р Е Г И С Т Р А Ц И Я'}</div>
      <h1>{mode === 'login' ? 'Вход в кабинет' : 'Создать аккаунт'}</h1>

      {mode === 'register' && (
        <label className="field">
          <span>Имя</span>
          <input name="name" type="text" required minLength={2} autoComplete="name" placeholder="Как вас зовут" />
        </label>
      )}
      <label className="field">
        <span>E-mail</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="field">
        <span>Пароль</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          placeholder="Минимум 8 символов"
        />
      </label>

      {state.error && <p className="form-error" role="alert">{state.error}</p>}

      <button className="button auth-submit" type="submit" disabled={pending}>
        <span className="button-label">{pending ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}</span>
        <span className="button-arrow">→</span>
      </button>

      <p className="auth-switch">
        {mode === 'login' ? (
          <>Нет аккаунта? <Link href="/register">Зарегистрироваться</Link></>
        ) : (
          <>Уже есть аккаунт? <Link href="/login">Войти</Link></>
        )}
      </p>
      <p className="auth-switch"><Link href="/">← На главную</Link></p>
    </form>
  );
}
