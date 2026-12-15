import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AuthForm from '../components/AuthForm';
import { getSessionUser } from '../../lib/auth';

export const metadata: Metadata = { title: 'Вход — Светлана Нильс' };

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect('/cabinet');
  return <main className="auth-page"><AuthForm mode="login" /></main>;
}
