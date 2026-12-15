import { cookies } from 'next/headers';
import { randomBytes } from 'crypto';
import { query, queryOne } from './db';

export type SessionUser = {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
  created_at: string;
};

const COOKIE = 'sn_session';
const TTL_DAYS = 30;

/** Создаёт сессию в БД и ставит httpOnly-куку. */
export async function createSession(userId: number): Promise<void> {
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + TTL_DAYS * 86400_000);
  await query(
    'INSERT INTO sessions (token, user_id, expires_at) VALUES ($1, $2, $3)',
    [token, userId, expires.toISOString()]
  );
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires,
  });
}

/** Возвращает текущего пользователя или null. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  return queryOne<SessionUser>(
    `SELECT u.id, u.email, u.name, u.role, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token = $1 AND s.expires_at > now()`,
    [token]
  );
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) await query('DELETE FROM sessions WHERE token = $1', [token]);
  store.delete(COOKIE);
}

export { COOKIE as SESSION_COOKIE };
