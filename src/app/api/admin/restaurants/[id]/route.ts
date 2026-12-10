// Operator detail for one restaurant: identity, plan, users, orders, finances.
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db/prisma';
import { authenticateRequest } from '@/server/auth/middleware';
import { isSuperAdmin } from '@/server/services/admin-access';
import { safeRoute } from '@/server/services/safe-route';
import { getTrialInfo } from '@/server/services/trial.service';

export const dynamic = 'force-dynamic';

async function handleGET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { auth, errorResponse } = await authenticateRequest(req);
  if (errorResponse || !auth) return errorResponse;
  if (!isSuperAdmin(auth.user.email)) return NextResponse.json({ success: false, error: 'Operator access required.' }, { status: 403 });

  const { id } = await ctx.params;
  const restaurant = await prisma.restaurant.findUnique({
    where: { id },
    include: {
      subscription: { include: { plan: true } },
      outlets: { orderBy: { isDefault: 'desc' } },
      users: { select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true } },
    },
  });
  if (!restaurant) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 });

  const now = new Date(), monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const orderStats = await prisma.order.aggregate({
    where: { restaurantId: id, status: { not: 'CANCELLED' } },
    _count: true, _sum: { totalAmount: true, paidAmount: true, taxAmount: true, discountAmount: true },
  });
  const monthStats = await prisma.order.aggregate({
    where: { restaurantId: id, status: { not: 'CANCELLED' }, createdAt: { gte: monthStart } },
    _count: true, _sum: { totalAmount: true, paidAmount: true },
  });
  const payments = await prisma.payment.aggregate({
    where: { restaurantId: id, status: 'COMPLETED' },
    _sum: { amount: true }, _count: true,
  });
  const pendingRefunds = await prisma.refundRequest.count({ where: { restaurantId: id, status: 'SUBMITTED' } });
  const recentOrders = await prisma.order.findMany({
    where: { restaurantId: id }, orderBy: { createdAt: 'desc' }, take: 15,
    select: { id: true, orderNumber: true, status: true, paymentStatus: true, totalAmount: true, createdAt: true },
  });

  return NextResponse.json({
    success: true,
    restaurant: {
      id: restaurant.id, name: restaurant.name, slug: restaurant.slug, email: restaurant.email, phone: restaurant.phone,
      currency: restaurant.currency, currencySymbol: restaurant.currencySymbol, createdAt: restaurant.createdAt.toISOString(),
      subscription: restaurant.subscription ? {
        plan: restaurant.subscription.plan.name, planCode: restaurant.subscription.plan.code,
        status: restaurant.subscription.status, trial: getTrialInfo(restaurant.subscription),
        currentPeriodEnd: restaurant.subscription.currentPeriodEnd.toISOString(),
      } : null,
      outlets: restaurant.outlets.map((o) => ({ id: o.id, name: o.name, code: o.code, isDefault: o.isDefault })),
      users: restaurant.users,
      allTime: { orders: orderStats._count, billed: orderStats._sum.totalAmount ?? 0, paid: orderStats._sum.paidAmount ?? 0, tax: orderStats._sum.taxAmount ?? 0, discount: orderStats._sum.discountAmount ?? 0 },
      thisMonth: { orders: monthStats._count, billed: monthStats._sum.totalAmount ?? 0, paid: monthStats._sum.paidAmount ?? 0 },
      collectedPayments: payments._sum.amount ?? 0,
      paymentsCount: payments._count,
      pendingRefunds,
      recentOrders,
    },
  }, { headers: { 'Cache-Control': 'no-store' } });
}
export const GET = safeRoute(handleGET);
