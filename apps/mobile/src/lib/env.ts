import { z } from 'zod';

/**
 * Public, bundled config. EXPO_PUBLIC_* must be referenced statically so
 * Expo can inline them — don't destructure process.env.
 */
const schema = z.object({
  supabaseUrl: z.url(),
  supabaseAnonKey: z.string().min(1, 'Set EXPO_PUBLIC_SUPABASE_ANON_KEY (see .env.example)'),
  sentryDsn: z.string().optional(),
});

export const env = schema.parse({
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN || undefined,
});
