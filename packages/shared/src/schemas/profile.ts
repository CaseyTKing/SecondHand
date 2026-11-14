import { z } from 'zod';

/**
 * Shared validation for profiles. Mirrors the CHECK constraints in
 * supabase/migrations/*_profiles.sql — change both together.
 */
export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9_]{3,24}$/, 'Use 3–24 letters, numbers or underscores');

export const profileUpdateSchema = z.object({
  username: usernameSchema.optional(),
  display_name: z.string().trim().min(1).max(50).nullable().optional(),
  bio: z.string().trim().max(300).nullable().optional(),
  location_city: z.string().trim().max(60).nullable().optional(),
});

export type ProfileUpdate = z.infer<typeof profileUpdateSchema>;
