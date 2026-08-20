import { NextRequest } from "next/server";
import { getSupabaseAdmin } from "./supabaseAdmin";

export async function requireAuth(req: NextRequest): Promise<{ uid: string } | null> {
  const header = req.headers.get("authorization") || "";
  const match = header.match(/^Bearer (.+)$/);
  if (!match) {
    return null;
  }
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.auth.getUser(match[1]);
  if (error || !data.user) {
    return null;
  }
  return { uid: data.user.id };
}
