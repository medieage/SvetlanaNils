'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { query, queryOne } from '../../lib/db';
import { getSessionUser } from '../../lib/auth';

const STATUSES = ['new', 'in_progress', 'done', 'cancelled'] as const;

async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== 'admin') redirect('/login');
  return user;
}

export async function setOrderStatus(orderId: number, status: string): Promise<void> {
  await requireAdmin();
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return;
  await query('UPDATE orders SET status = $1, updated_at = now() WHERE id = $2', [status, orderId]);
  revalidatePath('/admin');
}

export async function addOrderNote(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  const admin = await requireAdmin();
  const orderId = Number(formData.get('order_id'));
  const body = String(formData.get('body') ?? '').trim();
  if (!Number.isInteger(orderId) || !body) return { error: 'Напишите комментарий.' };
  const order = await queryOne('SELECT id FROM orders WHERE id = $1', [orderId]);
  if (!order) return { error: 'Заказ не найден.' };
  await query('INSERT INTO order_notes (order_id, author_id, body) VALUES ($1, $2, $3)', [orderId, admin.id, body]);
  revalidatePath('/admin');
  return {};
}

export async function setUserRole(userId: number, role: string): Promise<void> {
  const admin = await requireAdmin();
  if (userId === admin.id) return; // нельзя понизить себя
  if (role !== 'user' && role !== 'admin') return;
  await query('UPDATE users SET role = $1 WHERE id = $2', [role, userId]);
  revalidatePath('/admin');
}
