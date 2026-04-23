// FILE: src/lib/supabase/server.ts
// Server-side Supabase client for Server Actions and Route Handlers.
// Uses the anon key for public inserts (contacts, estimates).

import { createClient } from "@supabase/supabase-js";

// Resolve env vars once at module level so Next.js can inline them.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export function createServerSupabaseClient() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error(
      "[Supabase] Missing env vars. Ensure NEXT_PUBLIC_SUPABASE_URL and " +
        "NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local and restart the dev server."
    );
  }

  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
