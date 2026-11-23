import { supabaseBrowser } from "./browser";

// Browser-only compatibility exports for realtime client components.
export const supabaseClient = supabaseBrowser();
export { supabaseBrowser as createClient };
