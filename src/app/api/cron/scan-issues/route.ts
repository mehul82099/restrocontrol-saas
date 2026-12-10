// Cron / operator endpoint: runs issue detection and returns a summary.
// Protected by CRON_SECRET (Vercel cron sends Authorization: Bearer $CRON_SECRET).
import { NextRequest, NextResponse } from 'next/server';
import { collectIssues } from '@/server/services/admin-issues';
import { safeRoute } from '@/server/services/safe-route';

export const dynamic = 'force-dynamic';

async function handleGET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ success: false, error: 'Cron not configured.' }, { status: 503 });
  const authz = req.headers.get('authorization') || '';
  if (authz !== `Bearer ${secret}`) return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  const issues = await collectIssues();
  return NextResponse.json({
    success: true,
    counts: issues.reduce<Record<string, number>>((acc, i) => ((acc[i.type] = (acc[i.type] || 0) + 1), acc), {}),
    total: issues.length,
    sampledAt: new Date().toISOString(),
  });
}
export const GET = safeRoute(handleGET);
