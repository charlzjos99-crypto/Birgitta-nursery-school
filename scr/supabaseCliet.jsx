import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fztowxprebuuyvhcxjna.supabase.co";

const supabaseAnonKey = "WEKA_KEY_YAKO_HAPA";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
