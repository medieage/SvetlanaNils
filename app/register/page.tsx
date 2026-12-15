import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AuthForm from '../components/AuthForm';
import { getSessionUser } from '../../lib/auth';

export const metadata: Metadata = { title: 'Регистрация — Светлана Нильс' };

export default async function RegisterPage() {
  const user = await getSessionUser();
  if (user) redirect('/cabinet');
  return <main className="auth-page"><AuthForm mode="register" /></main>;
}
