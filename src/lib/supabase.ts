import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://zmqjrplkmqiukvqjendf.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InptcWpycGxrbXFpdWt2cWplbmRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5NDE2ODEsImV4cCI6MjA4OTUxNzY4MX0.LXEPsbM7nxN_gRQV6bjeGizjA0QrPMVUzN1u2SBokN0';

const isPlaceholder = (val: string) => !val || val === 'YOUR_SUPABASE_URL' || val === 'YOUR_SUPABASE_ANON_KEY';

export const supabase = !isPlaceholder(supabaseUrl) && !isPlaceholder(supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;
