import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, hashAdminSessionToken } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (token) {
    const supabaseAdmin = getSupabaseAdminClient();
    const tokenHash = hashAdminSessionToken(token);

    await supabaseAdmin
      .schema("recruitment")
      .from("admin_sessions")
      .update({ revoked_at: new Date().toISOString() })
      .eq("token_hash", tokenHash)
      .is("revoked_at", null);
  }

  cookieStore.delete(ADMIN_COOKIE_NAME);
  return NextResponse.json({ success: true });
}