import * as Sentry from '@sentry/nextjs';
import { scrubEvent } from './sentry-scrub';

// Browser errors only. No replay, no tracing. No DSN in env means Sentry stays off.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0,
    sendDefaultPii: false,
    integrations: (defaults) => defaults.filter((i) => i.name !== 'BrowserTracing'),
    beforeSend: scrubEvent,
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
