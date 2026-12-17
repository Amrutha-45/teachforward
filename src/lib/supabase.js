import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

// False until real values are added to .env, so the site never pretends to save data.
export const isSupabaseConfigured = Boolean(
  url &&
  key &&
  !url.includes('your-project-ref') &&
  !key.includes('your-publishable-or-anon-key'),
);

export const supabase = isSupabaseConfigured ? createClient(url, key) : null;
