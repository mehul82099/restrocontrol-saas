'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const ADMIN_EMAILS = ['mehuljhabak10@gmail.com'];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetch('/api/auth/me').then((r) => r.json()).then((d) => {
      const u = d?.user;
      setEmail(u?.email ?? '');
      setOk(!!u && ADMIN_EMAILS.includes(u.email.toLowerCase()));
    }).catch(() => setOk(false));
  }, []);

  if (ok === null) return <div className="p-8 text-sm text-slate-500">Checking operator access…</div>;
  if (!ok) return (
    <div className="p-8">
      <h1 className="text-lg font-semibold">Operator access required</h1>
      <p className="mt-2 text-sm text-slate-600">This area is restricted to the platform owner (admin).<br />Signed in as: {email || 'unknown'}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white px-6 py-3 flex items-center gap-6 text-sm">
        <span className="font-bold text-slate-800">RestroControl Admin</span>
        <Link href="/admin" className="text-slate-600 hover:text-slate-900">Dashboard</Link>
        <Link href="/admin/restaurants" className="text-slate-600 hover:text-slate-900">Restaurants</Link>
        <Link href="/admin/pnl" className="text-slate-600 hover:text-slate-900">Profit &amp; Loss</Link>
        <Link href="/admin/issues" className="text-slate-600 hover:text-slate-900">Issues</Link>
      </nav>
      <main className="p-6">{children}</main>
    </div>
  );
}
