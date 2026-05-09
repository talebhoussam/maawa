/**
 * Sentry — client-side initialization.
 *
 * Loaded by Next.js automatically when the package is installed.
 * The DSN comes from NEXT_PUBLIC_SENTRY_DSN; if it's unset we no-op so
 * dev environments don't accidentally ship telemetry.
 */

import * as Sentry from '@sentry/nextjs';

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    /* Capture 100% of error events; sample 10% of performance traces.
       Tune lower in production if traffic gets heavy. */
    tracesSampleRate: 0.1,
    /* Capture browser session replays only when an error happens —
       not every session. Avoids GDPR-sensitive recording. */
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1.0,
    environment: process.env.NODE_ENV,
    integrations: [
      Sentry.replayIntegration({
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],
    /* Drop events that come from user-cancelled fetches or browser
       extensions — they pollute the dashboard. */
    ignoreErrors: [
      'AbortError',
      'NetworkError when attempting to fetch resource',
      'top.GLOBALS',
    ],
  });
}
