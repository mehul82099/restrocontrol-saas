// Operator panel: all restaurants with subscription/plan/outlets/users + last order.
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db/prisma';
import { authenticateRequest } from '@/server/auth/middleware';
import { isSuperAdmin } from '@/server/services/admin-access';
import { safeRoute } from '@/server/services/safe-route';
import { getTrialInfo } from '@/server/services/trial.service';

export const dynamic = 'force-dynamic';

async function handleGET(req: NextRequest) {
  const { auth, errorResponse } = await authenticateRequest(req);
  if (errorResponse || !auth) return errorResponse;
  if (!isSuperAdmin(auth.user.email)) return NextResponse.json({ success: false, error: 'Operator access required.' }, { status: 403 });

  const restaurants = await prisma.restaurant.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      subscription: { include: { plan: true } },
      _count: { select: { outlets: true, users: true } },
    },
  });
  const lastOrders = await prisma.order.groupBy({ by: ['restaurantId'], _max: { createdAt: true } });
  const lastByRest = new Map(lastOrders.map((r) => [r.restaurantId, (r._max.createdAt as Date | null)?.toISOString() ?? null]));
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const ordersThisMonth = await prisma.order.groupBy({
    by: ['restaurantId'], where: { createdAt: { gte: monthStart } },
    _sum: { totalAmount: true, paidAmount: true }, _count: true,
  });
  const sumByRest = new Map(ordersThisMonth.map((r) => [r.restaurantId, r]));

  const rows = restaurants.map((r) => {
    const m = sumByRest.get(r.id);
    return {
      id: r.id, name: r.name, slug: r.slug, currency: r.currency, currencySymbol: r.currencySymbol,
      createdAt: r.createdAt.toISOString(),
      outlets: r._count.outlets, users: r._count.users,
      lastOrderAt: lastByRest.get(r.id),
      subscription: r.subscription ? {
        plan: r.subscription.plan.name, planCode: r.subscription.plan.code,
        status: r.subscription.status, trial: getTrialInfo(r.subscription),
        currentPeriodEnd: r.subscription.currentPeriodEnd.toISOString(),
      } : null,
      thisMonth: m ? { orders: m._count, billed: m._sum.totalAmount ?? 0, paid: m._sum.paidAmount ?? 0 } : { orders: 0, billed: 0, paid: 0 },
    };
  });

  return NextResponse.json({
    success: true,
    totals: {
      restaurants: rows.length,
      activeSubs: rows.filter((r) => r.subscription?.status === 'ACTIVE').length,
      trials: rows.filter((r) => r.subscription?.status === 'TRIALING').length,
      pastDue: rows.filter((r) => r.subscription?.status === 'PAST_DUE').length,
      noSubs: rows.filter((r) => !r.subscription).length,
    },
    restaurants: rows,
  }, { headers: { 'Cache-Control': 'no-store' } });
}
export const GET = safeRoute(handleGET);
