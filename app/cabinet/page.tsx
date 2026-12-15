import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSessionUser } from '../../lib/auth';
import { query } from '../../lib/db';
import ProfileForm from './ProfileForm';
import OrderForm from './OrderForm';
import LogoutButton from './LogoutButton';
import { logout } from '../actions/auth';

export const metadata: Metadata = { title: 'Личный кабинет — Светлана Нильс' };

export const dynamic = 'force-dynamic';

type Order = {
  id: number;
  service: string;
  description: string;
  price: number | null;
  status: 'new' | 'in_progress' | 'done' | 'cancelled';
  created_at: string;
};

const STATUS: Record<Order['status'], { label: string; cls: string }> = {
  new: { label: 'Новый', cls: 'st-new' },
  in_progress: { label: 'В работе', cls: 'st-progress' },
  done: { label: 'Выполнен', cls: 'st-done' },
  cancelled: { label: 'Отменён', cls: 'st-cancelled' },
};

const fmt = (d: string) => new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' });

export default async function CabinetPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  const { order } = await searchParams;

  const orders = await query<Order>(
    'SELECT id, service, description, price, status, created_at FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
    [user.id]
  );

  return (
    <main className="account-page">
      <header className="account-header">
        <div className="section-label">ЛИЧНЫЙ КАБИНЕТ</div>
        <h1>Здравствуйте, <em>{user.name}</em></h1>
        <div className="account-actions">
          {user.role === 'admin' && <Link className="text-link" href="/admin">Админ-панель →</Link>}
          <LogoutButton action={logout} />
        </div>
      </header>

      {order && <p className="form-success" role="status">Заказ отправлен — я свяжусь с вами и подтвержу детали.</p>}

      <section className="account-grid">
        <div className="account-card">
          <div className="section-label">М О И З А К А З Ы</div>
          {orders.length === 0 ? (
            <p className="muted">Заказов пока нет. Оформите первый ниже.</p>
          ) : (
            <ul className="order-list">
              {orders.map((o) => (
                <li key={o.id} className="order-item">
                  <div className="order-top">
                    <strong>{o.service}</strong>
                    <span className={`order-status ${STATUS[o.status].cls}`}>{STATUS[o.status].label}</span>
                  </div>
                  {o.description && <p>{o.description}</p>}
                  <div className="order-meta">
                    <span>{fmt(o.created_at)}</span>
                    {o.price && <span className="order-price">{o.price.toLocaleString('ru-RU')} ₽</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="account-card">
          <div className="section-label">Н О В Ы Й З А К А З</div>
          <OrderForm />
        </div>

        <div className="account-card">
          <div className="section-label">П Р О Ф И Л Ь</div>
          <ProfileForm name={user.name} email={user.email} />
        </div>
      </section>
    </main>
  );
}
