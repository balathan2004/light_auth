
import { createClient } from "@supabase/supabase-js";
import ws from "ws";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase URL or Publishable Key");
}

export const supabaseAuth = createClient(
    supabaseUrl,
    supabaseKey,
    {
        realtime: {
            transport: ws,
        },
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    }
);
