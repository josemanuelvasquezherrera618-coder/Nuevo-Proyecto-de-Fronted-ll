import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_NEXT_PUBLIC_SUPABASE_URL || "https://qilpceaxitairqsmenfz.supabase.co";
const supabaseKey = import.meta.env.VITE_NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_64M_ivsgjz6tLqf_boMluw_f6m-np3f";

export const supabase = createClient(supabaseUrl, supabaseKey);