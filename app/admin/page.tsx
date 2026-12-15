import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionUser } from '../../lib/auth';
import { query } from '../../lib/db';
import AdminOrders from './AdminOrders';
import AdminUsers from './AdminUsers';
import LogoutButton from '../cabinet/LogoutButton';
import { logout } from '../actions/auth';

export const metadata: Metadata = { title: 'Админ-панель — Светлана Нильс' };
export const dynamic = 'force-dynamic';

type AdminOrder = {
  id: number;
  service: string;
  description: string;
  price: number | null;
  status: 'new' | 'in_progress' | 'done' | 'cancelled';
  created_at: string;
  user_name: string;
  user_email: string;
  notes: { id: number; body: string; created_at: string; author_name: string | null }[];
};

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') redirect('/cabinet');

  const [orders, users, counts] = await Promise.all([
    query<AdminOrder>(
      `SELECT o.id, o.service, o.description, o.price, o.status, o.created_at,
              u.name AS user_name, u.email AS user_email,
              COALESCE(
                (SELECT json_agg(json_build_object('id', n.id, 'body', n.body, 'created_at', n.created_at, 'author_name', an.name)
                                 ORDER BY n.created_at)
                 FROM order_notes n LEFT JOIN users an ON an.id = n.author_id WHERE n.order_id = o.id),
                '[]'::json
              ) AS notes
         FROM orders o JOIN users u ON u.id = o.user_id
        ORDER BY o.created_at DESC`
    ),
    query<{ id: number; email: string; name: string; role: 'user' | 'admin'; created_at: string; orders_count: number }>(
      `SELECT u.id, u.email, u.name, u.role, u.created_at,
              (SELECT count(*)::int FROM orders o WHERE o.user_id = u.id) AS orders_count
         FROM users u ORDER BY u.created_at DESC`
    ),
    query<{ total: number; users: number; new_orders: number }>(
      `SELECT (SELECT count(*)::int FROM orders) AS total,
              (SELECT count(*)::int FROM users)   AS users,
              (SELECT count(*)::int FROM orders WHERE status='new') AS new_orders`
    ),
  ]);

  return (
    <main className="account-page admin-page">
      <header className="account-header">
        <div className="section-label">А Д М И Н - П А Н Е Л Ь</div>
        <h1>Управление <em>«Пером Феникса»</em></h1>
        <div className="account-actions">
          <Link className="text-link" href="/cabinet">Кабинет →</Link>
          <LogoutButton action={logout} />
        </div>
      </header>

      <div className="stats-row">
        <div className="stat"><strong>{counts[0]?.total ?? 0}</strong><span>заказов всего</span></div>
        <div className="stat"><strong>{counts[0]?.new_orders ?? 0}</strong><span>новых</span></div>
        <div className="stat"><strong>{counts[0]?.users ?? 0}</strong><span>пользователей</span></div>
      </div>

      <AdminOrders orders={orders} />

      <section className="account-card">
        <div className="section-label">П О Л Ь З О В А Т Е Л И</div>
        <AdminUsers users={users} selfId={user.id} />
      </section>
    </main>
  );
}
