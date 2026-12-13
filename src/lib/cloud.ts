import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://dfwbddmckfzfocpruvtj.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmd2JkZG1ja2Z6Zm9jcHJ1dnRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MjI1MDgsImV4cCI6MjA4MDE5ODUwOH0.W3L54uNszEi8uLmYDKm77xLFmjEAC05TgJ3M-ghSlMo';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});
