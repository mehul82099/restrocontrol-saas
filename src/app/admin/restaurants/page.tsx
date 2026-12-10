'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatINR } from '@/lib/gst';

interface R {
  id: string; name: string; slug: string; currencySymbol: string;
  outlets: number; users: number; lastOrderAt: string | null; createdAt: string;
  subscription: { plan: string; status: string; currentPeriodEnd: string } | null;
  thisMonth: { orders: number; billed: number; paid: number };
}

export default function AdminRestaurants() {
  const [rows, setRows] = useState<R[]>([]);
  const [totals, setTotals] = useState<Record<string, number> | null>(null);
  const [q, setQ] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch('/api/admin/restaurants').then((r) => r.json()).then((d) => {
      if (!d.success) { setErr('Failed to load'); return; }
      setRows(d.restaurants); setTotals(d.totals);
    }).catch(() => setErr('Failed to load'));
  }, []);

  const filtered = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()) || r.slug.toLowerCase().includes(q.toLowerCase()));
  const badge = (s: string | null) => {
    if (!s) return <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">NONE</span>;
    const cls = s === 'ACTIVE' ? 'bg-green-100 text-green-700' : s === 'TRIALING' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700';
    return <span className={`rounded px-2 py-0.5 text-xs ${cls}`}>{s}</span>;
  };

  return (
    <div className="max-w-7xl">
      <h1 className="text-xl font-bold text-slate-900">Restaurants</h1>
      {totals && (
        <p className="mt-1 text-sm text-slate-500">
          {totals.restaurants} total · {totals.activeSubs} active · {totals.trials} trials · {totals.pastDue} past due · {totals.noSubs} without subscription
        </p>
      )}
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by name / slug…"
        className="mt-4 w-72 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      <div className="mt-4 overflow-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Restaurant</th><th className="px-4 py-3">Plan / status</th>
              <th className="px-4 py-3">Outlets</th><th className="px-4 py-3">Users</th>
              <th className="px-4 py-3">This month</th><th className="px-4 py-3">Last order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <Link href={`/admin/restaurants/${r.id}`} className="font-semibold text-blue-600 hover:underline">{r.name}</Link>
                  <div className="text-xs text-slate-500">/{r.slug}</div>
                </td>
                <td className="px-4 py-3">
                  {badge(r.subscription?.status ?? null)}
                  <div className="mt-1 text-xs text-slate-500">{r.subscription?.plan ?? '—'} · ends {r.subscription ? new Date(r.subscription.currentPeriodEnd).toLocaleDateString() : '—'}</div>
                </td>
                <td className="px-4 py-3">{r.outlets}</td>
                <td className="px-4 py-3">{r.users}</td>
                <td className="px-4 py-3">
                  {r.thisMonth.orders} orders<br />
                  <span className="text-xs text-slate-500">{formatINR(Math.round(r.thisMonth.billed * 100))}</span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{r.lastOrderAt ? new Date(r.lastOrderAt).toLocaleString() : '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-center text-slate-400">No restaurants</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
