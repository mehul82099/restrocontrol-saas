'use client';

import { useCallback, useEffect, useState } from 'react';

interface Issue { id: string; type: string; severity: string; restaurantId: string; restaurantName: string; detail: string }
const RESOLVABLE = ['TRIAL_EXPIRED', 'SUBSCRIPTION_PAST_DUE'];

export default function AdminIssues() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = useCallback(() => {
    fetch('/api/admin/issues').then((r) => r.json()).then((d) => {
      if (!d.success) { setErr('Failed to load issues'); return; }
      setIssues(d.issues); setErr('');
    }).catch(() => setErr('Failed to load issues'));
  }, []);

  useEffect(load, [load]);

  const resolve = async (i: Issue) => {
    setBusy(i.id); setMsg('');
    try {
      const r = await fetch('/api/admin/issues/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: i.type, restaurantId: i.restaurantId }),
      });
      const d = await r.json();
      if (!d.success) { setErr(d.error || 'Could not resolve'); return; }
      setMsg(`${i.restaurantName}: ${d.result.message}`);
      setIssues(d.issues);
    } catch { setErr('Could not resolve'); } finally { setBusy(''); }
  };

  return (
    <div className="max-w-5xl">
      <h1 className="text-xl font-bold text-slate-900">Issues</h1>
      <p className="mt-1 text-sm text-slate-500">Auto-detected across all restaurants. High = needs operator action. Trial/past-due can be resolved inline; refunds go through the existing refund flow.</p>
      {msg && <p className="mt-2 text-sm text-green-700">{msg}</p>}
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      <ul className="mt-4 space-y-2">
        {issues.map((i) => (
          <li key={i.id} className="rounded-xl border bg-white p-4 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className={`rounded px-2 py-0.5 text-xs ${i.severity === 'high' ? 'bg-red-100 text-red-700' : i.severity === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{i.severity}</span>
                <span className="font-semibold text-slate-900">{i.restaurantName}</span>
                <span className="text-xs text-slate-400">{i.type}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{i.detail}</p>
            </div>
            {RESOLVABLE.includes(i.type) && (
              <button onClick={() => resolve(i)} disabled={busy === i.id}
                className="shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                {busy === i.id ? 'Working…' : 'Resolve'}
              </button>
            )}
          </li>
        ))}
        {issues.length === 0 && <li className="rounded-xl border bg-white p-6 text-center text-sm text-slate-400">No issues. 🎉</li>}
      </ul>
    </div>
  );
}
