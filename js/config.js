// ═══════════════════════════════════════════════
//  ARVIWE - Supabase Configuration
//  ضع هنا بيانات مشروعك من Supabase Dashboard
//  Settings > API > Project URL & anon key
// ═══════════════════════════════════════════════

const SUPABASE_URL  = 'https://bcfxvgyfkqrwqyfncvhw.supabase.co';
const SUPABASE_KEY  = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJjZnh2Z3lma3Fyd3F5Zm5jdmh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwOTA3OTYsImV4cCI6MjA4NzY2Njc5Nn0.SWkhB8zgnxlJs1ks5KHC3pXAl01aR7kBNjUSYbwPBqs';

window.supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    storageKey: 'arviwe-admin-session'
  }
});
