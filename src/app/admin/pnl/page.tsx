'use client';

import { useEffect, useState } from 'react';
import { formatINR } from '@/lib/gst';

interface Row { restaurantId: string; restaurantName: string; currencySymbol: string; orders: number; billed: number; collected: number; outstanding: number; refundRequestsPending: number; avgOrderValue: number }
interface Totals { orders: number; billed: number; collected: number; outstanding: number; refundRequestsPending: number }

export default function AdminPnl() {
  const now = new Date();
  const [month, setMonth] = useState(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`);
  const [rows, setRows] = useState<Row[]>([]);
  const [totals, setTotals] = useState<Totals | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch(`/api/admin/pnl?month=${month}`).then((r) => r.json()).then((d) => {
      if (!d.success) { setErr('Failed to load P&L'); return; }
      setRows(d.rows); setTotals(d.totals); setErr('');
    }).catch(() => setErr('Failed to load P&L'));
  }, [month]);

  const money = (rupees: number) => formatINR(Math.round(rupees * 100));

  return (
    <div className="max-w-7xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Profit &amp; Loss</h1>
        <input type="month" value={month} onChange={(e) => setMonth(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      </div>
      <p className="mt-1 text-sm text-slate-500">Live figures. Billed = non-cancelled order totals; collected = completed payments; outstanding = billed − collected. Refunds are tracked as request counts (no money column in schema).</p>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      <div className="mt-4 overflow-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Restaurant</th><th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Billed</th><th className="px-4 py-3">Collected</th>
              <th className="px-4 py-3">Outstanding</th><th className="px-4 py-3">Avg order</th>
              <th className="px-4 py-3">Pending refunds</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.restaurantId} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">{r.restaurantName}</td>
                <td className="px-4 py-3">{r.orders}</td>
                <td className="px-4 py-3">{money(r.billed)}</td>
                <td className="px-4 py-3">{money(r.collected)}</td>
                <td className="px-4 py-3 text-amber-700">{money(r.outstanding)}</td>
                <td className="px-4 py-3">{money(r.avgOrderValue)}</td>
                <td className="px-4 py-3">{r.refundRequestsPending}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="px-4 py-6 text-center text-slate-400">No data for this month.</td></tr>}
          </tbody>
          {totals && (
            <tfoot className="border-t bg-slate-50 font-semibold">
              <tr>
                <td className="px-4 py-3">Total</td>
                <td className="px-4 py-3">{totals.orders}</td>
                <td className="px-4 py-3">{money(totals.billed)}</td>
                <td className="px-4 py-3">{money(totals.collected)}</td>
                <td className="px-4 py-3 text-amber-700">{money(totals.outstanding)}</td>
                <td className="px-4 py-3">—</td>
                <td className="px-4 py-3">{totals.refundRequestsPending}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
