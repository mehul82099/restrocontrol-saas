import * as Sentry from '@sentry/nextjs';
import { scrubEvent } from './sentry-scrub';

// Errors only. No DSN in env means Sentry stays fully off.
export async function register() {
  const dsn = process.env.SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({
    dsn,
    tracesSampleRate: 0,
    sendDefaultPii: false,
    enableLogs: false,
    beforeSend: scrubEvent,
  });
}

export const onRequestError = Sentry.captureRequestError;
