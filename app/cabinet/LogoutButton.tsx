'use client';

export default function LogoutButton({ action }: { action: () => Promise<void> }) {
  return (
    <form action={action}>
      <button className="text-link logout-btn" type="submit">Выйти</button>
    </form>
  );
}
