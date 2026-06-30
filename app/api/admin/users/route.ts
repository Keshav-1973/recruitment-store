import { NextResponse } from "next/server";
import { requireOwnerSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { hashAdminPassword } from "@/lib/admin-password";

export async function GET() {
  const ownerRequired = await requireOwnerSession();
  if (ownerRequired) return ownerRequired;

  const supabaseAdmin = getSupabaseAdminClient();
  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("admin_users")
    .select("id, email, full_name, role, is_primary_owner, is_active, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, users: data ?? [] });
}

export async function POST(request: Request) {
  const ownerRequired = await requireOwnerSession();
  if (ownerRequired) return ownerRequired;

  try {
    const payload = await request.json();
    const email = String(payload?.email ?? "").trim().toLowerCase();
    const fullName = String(payload?.fullName ?? "").trim();
    const password = String(payload?.password ?? "");
    const role = payload?.role === "owner" ? "owner" : "admin";

    if (!email || !password || password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Email and password (min 8 chars) are required." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();

    const { data: existing } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existing?.id) {
      return NextResponse.json({ success: false, message: "Admin email already exists." }, { status: 400 });
    }

    const passwordHash = hashAdminPassword(password);

    const { data, error } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .insert({
        email,
        full_name: fullName || null,
        role,
        is_primary_owner: false,
        password_hash: passwordHash,
        is_active: true,
      })
      .select("id, email, full_name, role, is_primary_owner, is_active, created_at")
      .single();

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, user: data });
  } catch (error) {
    console.error("[api/admin/users:POST]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
