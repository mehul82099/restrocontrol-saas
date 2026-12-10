// Operator Profit & Loss (per restaurant, monthly). Money figures are derived
// from live data: billed = non-cancelled order totals, collected = completed
// payments, outstanding = billed - collected. Refunds appear as request counts
// (RefundRequest has no money column).
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/server/db/prisma';
import { authenticateRequest } from '@/server/auth/middleware';
import { isSuperAdmin } from '@/server/services/admin-access';
import { safeRoute } from '@/server/services/safe-route';

export const dynamic = 'force-dynamic';

async function handleGET(req: NextRequest) {
  const { auth, errorResponse } = await authenticateRequest(req);
  if (errorResponse || !auth) return errorResponse;
  if (!isSuperAdmin(auth.user.email)) return NextResponse.json({ success: false, error: 'Operator access required.' }, { status: 403 });

  const url = new URL(req.url);
  const raw = url.searchParams.get('month'); // YYYY-MM, default current month
  const now = new Date();
  const [y = now.getFullYear(), m = now.getMonth() + 1] = raw ? raw.split('-').map(Number) : [];
  const start = new Date(y, m - 1, 1);
  const end = new Date(y, m, 1);

  const [orders, payments, refunds, restaurants] = await Promise.all([
    prisma.order.groupBy({
      by: ['restaurantId'],
      where: { createdAt: { gte: start, lt: end }, status: { not: 'CANCELLED' } },
      _count: true, _sum: { totalAmount: true, paidAmount: true, taxAmount: true, discountAmount: true },
    }),
    prisma.payment.groupBy({
      by: ['restaurantId'],
      where: { createdAt: { gte: start, lt: end }, status: 'COMPLETED' },
      _count: true, _sum: { amount: true },
    }),
    prisma.refundRequest.groupBy({
      by: ['restaurantId'],
      where: { submittedAt: { gte: start, lt: end }, status: 'SUBMITTED' },
      _count: true,
    }),
    prisma.restaurant.findMany({ select: { id: true, name: true, currencySymbol: true } }),
  ]);

  const orderMap = new Map(orders.map((r) => [r.restaurantId, r]));
  const payMap = new Map(payments.map((r) => [r.restaurantId, r]));
  const refundMap = new Map(refunds.map((r) => [r.restaurantId, r]));

  const rows = restaurants.map((r) => {
    const o = orderMap.get(r.id), p = payMap.get(r.id), rf = refundMap.get(r.id);
    const billed = o?._sum.totalAmount ?? 0;
    const collected = p?._sum.amount ?? 0;
    return {
      restaurantId: r.id, restaurantName: r.name, currencySymbol: r.currencySymbol,
      orders: o?._count ?? 0,
      billed, collected,
      outstanding: Math.round((billed - collected) * 100) / 100,
      refundRequestsPending: rf?._count ?? 0,
      avgOrderValue: o?._count ? Math.round((billed / o._count) * 100) / 100 : 0,
    };
  });

  const totals = rows.reduce((acc, r) => ({
    orders: acc.orders + r.orders,
    billed: acc.billed + r.billed,
    collected: acc.collected + r.collected,
    outstanding: acc.outstanding + r.outstanding,
    refundRequestsPending: acc.refundRequestsPending + r.refundRequestsPending,
  }), { orders: 0, billed: 0, collected: 0, outstanding: 0, refundRequestsPending: 0 });

  return NextResponse.json({ success: true, month: start.toISOString().slice(0, 7), totals, rows },
    { headers: { 'Cache-Control': 'no-store' } });
}
export const GET = safeRoute(handleGET);
