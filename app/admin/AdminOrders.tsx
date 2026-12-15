'use client';

import { useActionState, useState, useTransition } from 'react';
import { setOrderStatus, addOrderNote } from './actions';

type Note = { id: number; body: string; created_at: string; author_name: string | null };
export type AdminOrder = {
  id: number;
  service: string;
  description: string;
  price: number | null;
  status: 'new' | 'in_progress' | 'done' | 'cancelled';
  created_at: string;
  user_name: string;
  user_email: string;
  notes: Note[];
};

const STATUS = {
  new: { label: 'Новый', cls: 'st-new' },
  in_progress: { label: 'В работе', cls: 'st-progress' },
  done: { label: 'Выполнен', cls: 'st-done' },
  cancelled: { label: 'Отменён', cls: 'st-cancelled' },
} as const;

const fmt = (d: string) => new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

function NoteForm({ orderId }: { orderId: number }) {
  const [state, action, pending] = useActionState<{ error?: string }, FormData>(addOrderNote, {});
  return (
    <form action={action} className="note-form">
      <input type="hidden" name="order_id" value={orderId} />
      <input name="body" required placeholder="Комментарий клиенту…" />
      <button className="button outline note-btn" type="submit" disabled={pending}>{pending ? '…' : 'Отправить'}</button>
      {state.error && <p className="form-error">{state.error}</p>}
    </form>
  );
}

export default function AdminOrders({ orders }: { orders: AdminOrder[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [, startTransition] = useTransition();
  const [pending, setPending] = useState(false);

  if (!orders.length) return (
    <section className="account-card">
      <div className="section-label">З А К А З Ы</div>
      <p className="muted">Заказов пока нет.</p>
    </section>
  );

  return (
    <section className="account-card">
      <div className="section-label">З А К А З Ы</div>
      <ul className="order-list">
        {orders.map((o) => (
          <li key={o.id} className="order-item">
            <div className="order-top">
              <strong>{o.service}</strong>
              <span className={`order-status ${STATUS[o.status].cls}`}>{STATUS[o.status].label}</span>
            </div>
            <div className="order-meta">
              <span>{o.user_name} · {o.user_email} · {fmt(o.created_at)}</span>
              {o.price && <span className="order-price">{o.price.toLocaleString('ru-RU')} ₽</span>}
            </div>
            {o.description && <p>{o.description}</p>}

            <div className="admin-controls">
              <select
                value={o.status}
                disabled={pending}
                onChange={(e) => {
                  const next = e.target.value;
                  setPending(true);
                  startTransition(async () => {
                    await setOrderStatus(o.id, next);
                    setPending(false);
                  });
                }}
              >
                {Object.entries(STATUS).map(([value, s]) => <option key={value} value={value}>{s.label}</option>)}
              </select>
              <button className="text-link" type="button" onClick={() => setOpen(open === o.id ? null : o.id)}>
                {open === o.id ? 'Скрыть переписку' : `Переписка (${o.notes.length})`}
              </button>
            </div>

            {open === o.id && (
              <div className="notes">
                {o.notes.length === 0 && <p className="muted">Комментариев нет.</p>}
                {o.notes.map((n) => (
                  <div className="note" key={n.id}>
                    <small>{n.author_name ?? 'Администратор'} · {fmt(n.created_at)}</small>
                    <p>{n.body}</p>
                  </div>
                ))}
                <NoteForm orderId={o.id} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
