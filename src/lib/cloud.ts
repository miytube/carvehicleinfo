import { createClient } from '@supabase/supabase-js';
// Publishable browser key only. AI credentials remain in the existing Cloud function.
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
 auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});
