'use client';

import { useTransition } from 'react';
import { setUserRole } from './actions';

type AdminUser = {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
  created_at: string;
  orders_count: number;
};

const fmt = (d: string) => new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

export default function AdminUsers({ users, selfId }: { users: AdminUser[]; selfId: number }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="table-wrap">
      <table className="admin-table">
        <thead>
          <tr><th>Имя</th><th>E-mail</th><th>Роль</th><th>Заказов</th><th>Регистрация</th><th /></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role === 'admin' ? 'Администратор' : 'Клиент'}</td>
              <td>{u.orders_count}</td>
              <td>{fmt(u.created_at)}</td>
              <td>
                {u.id !== selfId && (
                  <button
                    className="text-link"
                    type="button"
                    disabled={pending}
                    onClick={() => startTransition(() => setUserRole(u.id, u.role === 'admin' ? 'user' : 'admin'))}
                  >
                    {u.role === 'admin' ? 'Снять админа' : 'Сделать админом'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
