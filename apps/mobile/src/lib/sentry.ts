import * as Sentry from '@sentry/react-native';
import Constants from 'expo-constants';

import { env } from './env';

/**
 * Crash + error reporting with NO personal data: no IPs, no user emails/names,
 * no request bodies. Users are identified (if ever) by opaque id only.
 */
export function initSentry() {
  if (!env.sentryDsn) return;

  Sentry.init({
    dsn: env.sentryDsn,
    environment: String(Constants.expoConfig?.extra?.appVariant ?? 'dev'),
    sendDefaultPii: false,
    attachScreenshot: false,
    attachViewHierarchy: false,
    tracesSampleRate: 0.1,
    beforeSend(event) {
      if (event.user) event.user = event.user.id ? { id: event.user.id } : undefined;
      if (event.request) {
        delete event.request.data;
        delete event.request.cookies;
        delete event.request.headers;
      }
      return event;
    },
    beforeBreadcrumb(crumb) {
      // Drop console + http payloads that could carry user content.
      if (crumb.category === 'console') return null;
      if (crumb.data) delete crumb.data.body;
      return crumb;
    },
  });
}

export { Sentry };
