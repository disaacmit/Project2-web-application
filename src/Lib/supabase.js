import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL  = 'https://bnhnjrynebgqupnoqxti.supabase.co';
const SUPABASE_ANON = 'sb_publishable_3LOiIbDgCDcxaFKzHhc8bw_AsSy6Yza';     

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON, {
  auth: {
    persistSession:   true,
    autoRefreshToken: true,
  },
});