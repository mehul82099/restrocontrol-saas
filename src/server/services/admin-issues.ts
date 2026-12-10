// Live issue detection + resolution for the operator panel. Issues are computed
// on the fly from the DB (no new tables). Resolution mutates existing entities.
import { prisma } from '@/server/db/prisma';
import { getTrialInfo } from './trial.service';

export type IssueType = 'TRIAL_EXPIRED' | 'SUBSCRIPTION_PAST_DUE' | 'REFUND_PENDING' | 'INACTIVE_RESTAURANT';

export interface AdminIssue {
  id: string;
  type: IssueType;
  severity: 'high' | 'medium' | 'low';
  restaurantId: string;
  restaurantName: string;
  detail: string;
  createdAt: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export async function collectIssues(now = new Date()): Promise<AdminIssue[]> {
  const issues: AdminIssue[] = [];
  const push = (i: Omit<AdminIssue, 'id' | 'createdAt'>) =>
    issues.push({ ...i, id: `${i.type}:${i.restaurantId}`, createdAt: now.toISOString() });

  // 1) Expired trials
  const trials = await prisma.subscription.findMany({
    where: { status: 'TRIALING' },
    include: { restaurant: { select: { name: true } } },
  });
  for (const t of trials) {
    if (getTrialInfo(t, now).expired) {
      push({
        type: 'TRIAL_EXPIRED', severity: 'high',
        restaurantId: t.restaurantId, restaurantName: t.restaurant.name,
        detail: `Trial expired on ${t.currentPeriodEnd.toISOString().slice(0, 10)}. Needs plan or extension.`,
      });
    }
  }

  // 2) Past-due subscriptions
  const pastDue = await prisma.subscription.findMany({
    where: { status: 'PAST_DUE' },
    include: { restaurant: { select: { name: true } } },
  });
  for (const s of pastDue) {
    push({
      type: 'SUBSCRIPTION_PAST_DUE', severity: 'high',
      restaurantId: s.restaurantId, restaurantName: s.restaurant.name,
      detail: 'Subscription is PAST_DUE (charge failed/abandoned).',
    });
  }

  // 3) Pending refund requests
  const refunds = await prisma.refundRequest.findMany({
    where: { status: 'SUBMITTED' },
    orderBy: { submittedAt: 'asc' },
    take: 100,
  });
  for (const r of refunds) {
    push({
      type: 'REFUND_PENDING', severity: 'medium',
      restaurantId: r.restaurantId, restaurantName: r.restaurantName,
      detail: `Refund request from ${r.submittedAt.toISOString().slice(0, 10)} (payment ref ${r.paymentReference}).`,
    });
  }

  // 4) Inactive restaurants (no orders in 14 days, still on active/trial plan)
  const cutoff = new Date(now.getTime() - 14 * DAY_MS);
  const lastOrders = await prisma.order.groupBy({
    by: ['restaurantId'], _max: { createdAt: true },
  });
  const lastOrderByRest = new Map(lastOrders.map((r) => [r.restaurantId, r._max.createdAt as Date | null]));
  const activeSubs = await prisma.subscription.findMany({
    where: { status: { in: ['ACTIVE', 'TRIALING'] } },
    include: { restaurant: { select: { name: true } } },
  });
  for (const s of activeSubs) {
    const last = lastOrderByRest.get(s.restaurantId);
    if (!last || last < cutoff) {
      push({
        type: 'INACTIVE_RESTAURANT', severity: 'low',
        restaurantId: s.restaurantId, restaurantName: s.restaurant.name,
        detail: last ? `No orders since ${last.toISOString().slice(0, 10)}.` : 'No orders ever recorded.',
      });
    }
  }

  return issues.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === 'high' ? -1 : 1));
}

export async function resolveIssue(type: IssueType, restaurantId: string, actorUserId: string) {
  switch (type) {
    case 'TRIAL_EXPIRED': {
      // Extend trial by 7 more days (operator manual override).
      const end = new Date(Date.now() + 7 * DAY_MS);
      await prisma.subscription.update({
        where: { restaurantId },
        data: { status: 'TRIALING', currentPeriodEnd: end },
      });
      return { action: 'trial-extended', message: 'Trial extended by 7 days.' };
    }
    case 'SUBSCRIPTION_PAST_DUE': {
      // Manual operator reactivation; end of period = now + 30 days.
      const end = new Date(Date.now() + 30 * DAY_MS);
      await prisma.subscription.update({
        where: { restaurantId },
        data: { status: 'ACTIVE', currentPeriodEnd: end },
      });
      return { action: 'subscription-reactivated', message: 'Subscription set ACTIVE (30-day period).' };
    }
    default:
      return { action: 'none', message: 'This issue type has no inline auto-resolution.' };
  }
}
