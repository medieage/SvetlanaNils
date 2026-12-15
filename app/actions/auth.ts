'use server';

import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { query, queryOne } from '../../lib/db';
import { createSession, destroySession, getSessionUser } from '../../lib/auth';

export type AuthState = { error?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function register(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');

  if (name.length < 2) return { error: 'Укажите имя (минимум 2 символа).' };
  if (!EMAIL_RE.test(email)) return { error: 'Некорректный e-mail.' };
  if (password.length < 8) return { error: 'Пароль должен быть не короче 8 символов.' };

  const existing = await queryOne('SELECT id FROM users WHERE email = $1', [email]);
  if (existing) return { error: 'Пользователь с таким e-mail уже зарегистрирован.' };

  const hash = await bcrypt.hash(password, 12);
  const rows = await query<{ id: number }>(
    "INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3) RETURNING id",
    [email, name, hash]
  );
  await createSession(rows[0].id);
  redirect('/cabinet');
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');

  const user = await queryOne<{ id: number; password_hash: string }>(
    'SELECT id, password_hash FROM users WHERE email = $1',
    [email]
  );
  const ok = user && (await bcrypt.compare(password, user.password_hash));
  if (!ok) return { error: 'Неверный e-mail или пароль.' };

  await createSession(user.id);
  redirect('/cabinet');
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect('/');
}

export async function updateProfile(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const name = String(formData.get('name') ?? '').trim();
  if (name.length < 2) return { error: 'Имя слишком короткое.' };
  await query('UPDATE users SET name = $1 WHERE id = $2', [name, user.id]);

  const password = String(formData.get('password') ?? '');
  if (password) {
    if (password.length < 8) return { error: 'Новый пароль должен быть не короче 8 символов.' };
    const hash = await bcrypt.hash(password, 12);
    await query('UPDATE users SET password_hash = $1 WHERE id = $2', [hash, user.id]);
    await destroySession(); // принудительный re-login после смены пароля
  }
  return password ? { error: 'Пароль изменён — войдите заново.' } : {};
}

export async function createOrder(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const service = String(formData.get('service') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const priceRaw = String(formData.get('price') ?? '').trim();
  if (!service) return { error: 'Выберите услугу.' };
  const price = priceRaw ? Number(priceRaw.replace(/\D/g, '')) : null;
  if (priceRaw && (!Number.isFinite(price) || price <= 0)) return { error: 'Некорректная цена.' };

  await query('INSERT INTO orders (user_id, service, description, price) VALUES ($1, $2, $3, $4)', [
    user.id, service, description, price,
  ]);
  redirect('/cabinet?order=1');
}
