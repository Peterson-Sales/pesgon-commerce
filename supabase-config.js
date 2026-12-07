// PESGON - Conexão com Supabase

const SUPABASE_URL = "https://qqxzidbuknmqemojqjym.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_3lkr_lsAV97YipZVqW6R5A_0PeKcYoj";

const pesgonSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
