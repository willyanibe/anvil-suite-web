import { getSupabaseAdmin } from "./supabaseAdmin";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

export async function checkRateLimit(key: string): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  const now = new Date();

  const { data: existing } = await supabase
    .from("rate_limits")
    .select("window_start, count")
    .eq("key", key)
    .maybeSingle();

  if (!existing) {
    await supabase.from("rate_limits").insert({
      key,
      window_start: now.toISOString(),
      count: 1,
    });
    return true;
  }

  const windowStart = new Date(existing.window_start);
  if (now.getTime() - windowStart.getTime() > WINDOW_MS) {
    await supabase
      .from("rate_limits")
      .update({ window_start: now.toISOString(), count: 1 })
      .eq("key", key);
    return true;
  }

  if (existing.count >= MAX_REQUESTS) {
    return false;
  }

  await supabase
    .from("rate_limits")
    .update({ count: existing.count + 1 })
    .eq("key", key);
  return true;
}
