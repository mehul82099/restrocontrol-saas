'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { formatINR } from '@/lib/gst';

interface Detail {
  id: string; name: string; slug: string; email: string | null; phone: string | null;
  currencySymbol: string; createdAt: string;
  subscription: { plan: string; status: string; currentPeriodEnd: string } | null;
  outlets: { id: string; name: string; code: string; isDefault: boolean }[];
  users: { id: string; name: string; email: string; role: string; isActive: boolean }[];
  allTime: { orders: number; billed: number; paid: number; tax: number; discount: number };
  thisMonth: { orders: number; billed: number; paid: number };
  collectedPayments: number; paymentsCount: number; pendingRefunds: number;
  recentOrders: { id: string; orderNumber: string; status: string; paymentStatus: string; totalAmount: number; createdAt: string }[];
}

export default function RestaurantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [d, setD] = useState<Detail | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch(`/api/admin/restaurants/${id}`).then((r) => r.json()).then((x) => {
      if (!x.success) { setErr(x.error || 'Failed to load'); return; }
      setD(x.restaurant);
    }).catch(() => setErr('Failed to load'));
  }, [id]);

  if (err) return <div className="p-4 text-sm text-red-600">{err}</div>;
  if (!d) return <div className="p-4 text-sm text-slate-500">Loading…</div>;

  const stat = (label: string, value: string, sub?: string) => (
    <div className="rounded-xl border bg-white p-4">
      <div className="text-xs uppercase text-slate-500">{label}</div>
      <div className="mt-1 text-xl font-bold text-slate-900">{value}</div>
      {sub && <div className="text-xs text-slate-500">{sub}</div>}
    </div>
  );

  return (
    <div className="max-w-6xl">
      <Link href="/admin/restaurants" className="text-sm text-blue-600">← All restaurants</Link>
      <h1 className="mt-2 text-xl font-bold text-slate-900">{d.name} <span className="text-sm font-normal text-slate-400">/{d.slug}</span></h1>
      <p className="text-sm text-slate-500">{d.email || '—'} · {d.phone || '—'} · created {new Date(d.createdAt).toLocaleDateString()}</p>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {stat('Subscription', d.subscription?.status ?? 'NONE', d.subscription ? `${d.subscription.plan} · ends ${new Date(d.subscription.currentPeriodEnd).toLocaleDateString()}` : undefined)}
        {stat('All-time orders', String(d.allTime.orders), `billed ${formatINR(Math.round(d.allTime.billed * 100))}`)}
        {stat('This month', String(d.thisMonth.orders), `billed ${formatINR(Math.round(d.thisMonth.billed * 100))}`)}
        {stat('Collected payments', formatINR(Math.round(d.collectedPayments * 100)), `${d.paymentsCount} completed`)}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-4">
          <h2 className="font-semibold text-slate-900">Outlets</h2>
          <ul className="mt-2 text-sm divide-y divide-slate-100">
            {d.outlets.map((o) => (
              <li key={o.id} className="py-2 flex items-center gap-2">
                <span>{o.name}</span><span className="text-xs text-slate-400">({o.code})</span>
                {o.isDefault && <span className="rounded bg-slate-100 px-2 text-xs text-slate-600">default</span>}
              </li>
            ))}
          </ul>
          <h2 className="mt-4 font-semibold text-slate-900">Users</h2>
          <ul className="mt-2 text-sm divide-y divide-slate-100">
            {d.users.map((u) => (
              <li key={u.id} className="py-2 flex items-center justify-between">
                <span>{u.name} <span className="text-xs text-slate-400">&lt;{u.email}&gt;</span></span>
                <span className="text-xs text-slate-500">{u.role}{u.isActive ? '' : ' · disabled'}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">{d.pendingRefunds} pending refund request(s) — see Issues page.</p>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <h2 className="font-semibold text-slate-900">Recent orders</h2>
          <ul className="mt-2 text-sm divide-y divide-slate-100">
            {d.recentOrders.map((o) => (
              <li key={o.id} className="py-2 flex items-center justify-between">
                <span>#{o.orderNumber} <span className="text-xs text-slate-400">{o.status}/{o.paymentStatus}</span></span>
                <span className="font-medium">{formatINR(Math.round(o.totalAmount * 100))} · {new Date(o.createdAt).toLocaleString()}</span>
              </li>
            ))}
            {d.recentOrders.length === 0 && <li className="py-2 text-slate-400">No orders yet</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
