'use client';

import { useActionState } from 'react';
import { createOrder, type AuthState } from '../actions/auth';

const SERVICES = [
  'Консультация · 2 500 ₽',
  'Наставничество · 35 000 ₽',
  'Индивидуальное наставничество · 55 000 ₽/мес',
  'Бизнес-книга · 25 000 ₽',
  'Бизнес-книга (идея с нуля) · 30 000 ₽',
  'Рассказ · 35 000 ₽',
  'Повесть · 77 000 ₽',
  'Роман · от 140 000 ₽',
  'Другое',
];

export default function OrderForm() {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(createOrder, {});

  return (
    <form className="auth-form compact" action={formAction}>
      <label className="field">
        <span>Услуга</span>
        <select name="service" required defaultValue="">
          <option value="" disabled>Выберите услугу</option>
          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <label className="field">
        <span>О вашем проекте</span>
        <textarea name="description" rows={4} placeholder="Расскажите об идее, жанре, сроках — даже в двух словах" />
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="button auth-submit" type="submit" disabled={pending}>
        <span className="button-label">{pending ? 'Отправляем…' : 'Оформить заказ'}</span>
        <span className="button-arrow">→</span>
      </button>
      <p className="muted">После оформления я свяжусь с вами для подтверждения деталей.</p>
    </form>
  );
}
