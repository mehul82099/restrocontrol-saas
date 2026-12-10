'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatINR } from '@/lib/gst';

interface Totals { restaurants: number; activeSubs: number; trials: number; pastDue: number; noSubs: number }
interface PnlTotals { orders: number; billed: number; collected: number; outstanding: number; refundRequestsPending: number }
interface Issue { id: string; type: string; severity: string; restaurantId: string; restaurantName: string; detail: string }

export default function AdminDashboard() {
  const [totals, setTotals] = useState<Totals | null>(null);
  const [pnl, setPnl] = useState<PnlTotals | null>(null);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/restaurants').then((r) => r.json()),
      fetch('/api/admin/pnl').then((r) => r.json()),
      fetch('/api/admin/issues').then((r) => r.json()),
    ]).then(([a, b, c]) => {
      if (!a.success || !b.success || !c.success) { setErr('Failed to load admin data'); return; }
      setTotals(a.totals); setPnl(b.totals); setIssues(c.issues);
    }).catch(() => setErr('Failed to load admin data'));
  }, []);

  const card = (label: string, value: string | number, sub?: string) => (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-xs uppercase text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-bold text-slate-900">{value}</div>
      {sub ? <div className="mt-1 text-xs text-slate-500">{sub}</div> : null}
    </div>
  );

  return (
    <div className="max-w-6xl">
      <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      {totals && (
        <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
          {card('Restaurants', totals.restaurants)}
          {card('Active subs', totals.activeSubs)}
          {card('Trials', totals.trials)}
          {card('Past due', totals.pastDue, 'needs attention')}
          {card('No subscription', totals.noSubs)}
        </div>
      )}
      {pnl && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {card('Billed (month)', formatINR(Math.round(pnl.billed * 100)))}
          {card('Collected (month)', formatINR(Math.round(pnl.collected * 100)))}
          {card('Outstanding', formatINR(Math.round(pnl.outstanding * 100)), 'billed − collected')}
          {card('Pending refunds', pnl.refundRequestsPending)}
        </div>
      )}
      <div className="mt-6 rounded-xl border bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Open issues</h2>
          <Link href="/admin/issues" className="text-sm text-blue-600">View all →</Link>
        </div>
        <ul className="mt-3 divide-y divide-slate-100">
          {issues.slice(0, 6).map((i) => (
            <li key={i.id} className="py-2 text-sm flex items-center gap-3">
              <span className={`rounded px-2 py-0.5 text-xs ${i.severity === 'high' ? 'bg-red-100 text-red-700' : i.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{i.severity}</span>
              <span className="font-medium">{i.restaurantName}</span>
              <span className="text-slate-500 truncate">{i.detail}</span>
            </li>
          ))}
          {issues.length === 0 && <li className="py-2 text-sm text-slate-500">No open issues. 🎉</li>}
        </ul>
      </div>
    </div>
  );
}
