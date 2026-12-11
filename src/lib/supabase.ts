import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getEnv } from "../config/env";

let client: SupabaseClient | null = null;

export function getSupabase() {
  if (!client) {
    const { supabaseUrl, supabaseAnonKey } = getEnv();
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}
