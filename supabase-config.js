// ============================================================================
// Shital Venture — Live Supabase Configuration
// Project: shital-venture (ap-south-1 Mumbai)
// Uses modern publishable key (safe for frontend with RLS enabled).
// ============================================================================

window.SV_SUPABASE_CONFIG = {
  url: "https://uhknbetiscdyihsikhqv.supabase.co",
  anonKey: "sb_publishable_K9pYcYbeVs5M7OHyZDVc5g_t1VdGzMG"
};

window.svSupabaseEnabled = function () {
  const cfg = window.SV_SUPABASE_CONFIG || {};
  return Boolean(cfg.url && cfg.anonKey && window.supabase);
};

window.svGetSupabase = function () {
  if (!window.svSupabaseEnabled()) return null;
  if (!window.__svSbClient) {
    window.__svSbClient = window.supabase.createClient(
      window.SV_SUPABASE_CONFIG.url,
      window.SV_SUPABASE_CONFIG.anonKey
    );
  }
  return window.__svSbClient;
};
