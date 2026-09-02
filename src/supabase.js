import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://gmtixhohjfpubpouckcu.supabase.co";

const supabaseAnonKey =
  "sb_publishable_vwPhXmd0bEIClY1KH95e6Q_SpqPtZQT";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);