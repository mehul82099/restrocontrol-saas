import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db/prisma';
import { authenticateRequest } from '@/server/auth/middleware';
import { isSuperAdmin } from '@/server/services/admin-access';
import { collectIssues } from '@/server/services/admin-issues';
import { safeRoute } from '@/server/services/safe-route';

export const dynamic = 'force-dynamic';

async function handleGET(req: NextRequest) {
  const { auth, errorResponse } = await authenticateRequest(req);
  if (errorResponse || !auth) return errorResponse;
  if (!isSuperAdmin(auth.user.email)) return NextResponse.json({ success: false, error: 'Operator access required.' }, { status: 403 });
  const issues = await collectIssues();
  const pendingRefunds = await prisma.refundRequest.count({ where: { status: 'SUBMITTED' } });
  return NextResponse.json({ success: true, issues, pendingRefunds },
    { headers: { 'Cache-Control': 'no-store' } });
}
export const GET = safeRoute(handleGET);
