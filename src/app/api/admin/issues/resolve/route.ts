import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db/prisma';
import { authenticateRequest } from '@/server/auth/middleware';
import { isSuperAdmin } from '@/server/services/admin-access';
import { resolveIssue, collectIssues, type IssueType } from '@/server/services/admin-issues';
import { safeRoute } from '@/server/services/safe-route';
import { readBoundedText } from '@/server/services/auth-request-security';

export const dynamic = 'force-dynamic';

async function handlePOST(req: NextRequest) {
  const { auth, errorResponse } = await authenticateRequest(req);
  if (errorResponse || !auth) return errorResponse;
  if (!isSuperAdmin(auth.user.email)) return NextResponse.json({ success: false, error: 'Operator access required.' }, { status: 403 });
  const text = await readBoundedText(req, 2048);
  const body = JSON.parse(text);
  const type = body.type as IssueType;
  const restaurantId = body.restaurantId;
  if (typeof type !== 'string' || typeof restaurantId !== 'string') return NextResponse.json({ success: false, error: 'Bad request.' }, { status: 400 });
  const result = await resolveIssue(type, restaurantId, auth.user.userId);
  if (result.action === 'none') return NextResponse.json({ success: false, error: result.message }, { status: 400 });
  await prisma.auditLog.create({
    data: {
      restaurantId, userId: auth.user.userId, action: `admin.resolve.${type}`,
      entity: 'Subscription', entityId: restaurantId,
      after: JSON.stringify({ note: result.message, operator: auth.user.email }),
    },
  }).catch(() => {});
  const issues = await collectIssues();
  return NextResponse.json({ success: true, result, issues });
}
export const POST = safeRoute(handlePOST);
