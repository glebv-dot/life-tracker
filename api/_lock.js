const SUPABASE_URL = "https://vgurpottnlcixzjmatlz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZndXJwb3R0bmxjaXh6am1hdGx6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMDc2MTMsImV4cCI6MjA5NDc4MzYxM30.60bgWxj79Md4eNZYrfnYEQgUNjQr4SJEK27QcTsoRr0"; // public, same as in index.html

// Same lock as the app's sync: once a sync password is set in the database, only devices that have it can read a row, or use the AI features.
export async function allowed(req) {
  const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };
  const secret = req.headers["x-app-secret"];
  if (secret) headers["x-app-secret"] = secret;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/life_tracker_data?user_id=eq.default&select=data_key&limit=1`, { headers });
  if (!res.ok) return false;
  const rows = await res.json();
  return Array.isArray(rows) && rows.length > 0;
}
