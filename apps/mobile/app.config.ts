import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * dev | staging | prod. Each variant installs side by side with its own
 * name and bundle id, and points at its own Supabase/Stripe (via env).
 */
type Variant = 'dev' | 'staging' | 'prod';

const variant = (process.env.APP_VARIANT ?? 'dev') as Variant;
if (!['dev', 'staging', 'prod'].includes(variant)) {
  throw new Error(`Unknown APP_VARIANT "${variant}" — use dev, staging or prod`);
}

// Keep in sync with APP_NAME in packages/shared/src/config.ts.
const BASE_NAME = 'SecondHand';
const BASE_ID = 'app.secondhand'; // placeholder — change with the final name

const byVariant: Record<Variant, { name: string; id: string; scheme: string }> = {
  dev: { name: `${BASE_NAME} Dev`, id: `${BASE_ID}.dev`, scheme: 'secondhand-dev' },
  staging: { name: `${BASE_NAME} Beta`, id: `${BASE_ID}.staging`, scheme: 'secondhand-staging' },
  prod: { name: BASE_NAME, id: BASE_ID, scheme: 'secondhand' },
};

const v = byVariant[variant];

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: v.name,
  slug: 'secondhand',
  scheme: v.scheme,
  version: '0.1.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  ios: {
    bundleIdentifier: v.id,
    supportsTablet: false,
    usesAppleSignIn: true,
    config: { usesNonExemptEncryption: false },
    // Privacy manifest: required-reason APIs are filled in as SDKs are added (S1+).
    privacyManifests: {
      NSPrivacyTracking: false,
      NSPrivacyTrackingDomains: [],
      NSPrivacyCollectedDataTypes: [],
      NSPrivacyAccessedAPITypes: [],
    },
  },
  android: {
    package: v.id,
    adaptiveIcon: {
      backgroundColor: '#ffffff',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: { favicon: './assets/favicon.png' },
  plugins: [
    'expo-router',
    'expo-image',
    'expo-font',
    [
      'expo-splash-screen',
      { image: './assets/splash-icon.png', backgroundColor: '#ffffff', imageWidth: 120 },
    ],
    '@sentry/react-native/expo',
  ],
  experiments: { typedRoutes: true },
  extra: { appVariant: variant },
});
