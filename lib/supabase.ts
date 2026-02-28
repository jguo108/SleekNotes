import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export const getSupabase = (): SupabaseClient => {
  if (!supabaseInstance) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      // During build or if not configured, we might not have these.
      // We return a proxy or handle it gracefully. 
      // For now, we'll just try to create it and let it fail if actually used without keys.
      // But to prevent module-load crashes:
      return createClient(
        supabaseUrl || 'https://placeholder.supabase.co', 
        supabaseAnonKey || 'placeholder'
      );
    }
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseInstance;
};

export const supabase = getSupabase();
