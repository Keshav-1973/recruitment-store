import { NextResponse } from "next/server";
import { requireOwnerSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { hashAdminPassword } from "@/lib/admin-password";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const ownerRequired = await requireOwnerSession();
  if (ownerRequired) return ownerRequired;

  try {
    const { id } = await context.params;
    const payload = await request.json();

    const updates: {
      full_name?: string | null;
      is_active?: boolean;
      password_hash?: string;
      role?: "owner" | "admin";
    } = {};

    if ("fullName" in payload) {
      const fullName = String(payload.fullName ?? "").trim();
      updates.full_name = fullName || null;
    }

    if ("isActive" in payload) {
      updates.is_active = Boolean(payload.isActive);
    }

    if ("role" in payload) {
      updates.role = payload.role === "owner" ? "owner" : "admin";
    }

    if ("password" in payload) {
      const password = String(payload.password ?? "");
      if (password.length < 8) {
        return NextResponse.json(
          { success: false, message: "Password must be at least 8 characters." },
          { status: 400 }
        );
      }
      updates.password_hash = hashAdminPassword(password);
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ success: false, message: "No valid updates provided." }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdminClient();

    if ("isActive" in updates && updates.is_active === false) {
      const { data: target } = await supabaseAdmin
        .schema("recruitment")
        .from("admin_users")
        .select("email, role, is_active, is_primary_owner")
        .eq("id", id)
        .maybeSingle();

      const configuredPrimaryOwnerEmail = process.env.ADMIN_PORTAL_EMAIL?.trim().toLowerCase();
      const isConfiguredPrimaryOwner =
        Boolean(configuredPrimaryOwnerEmail) &&
        target?.email?.trim().toLowerCase() === configuredPrimaryOwnerEmail;

      if (target?.is_primary_owner || isConfiguredPrimaryOwner) {
        return NextResponse.json(
          { success: false, message: "Primary owner account cannot be deactivated." },
          { status: 400 }
        );
      }

      if (target?.role === "owner" && target?.is_active) {
        const { count } = await supabaseAdmin
          .schema("recruitment")
          .from("admin_users")
          .select("id", { count: "exact", head: true })
          .eq("role", "owner")
          .eq("is_active", true);

        if ((count ?? 0) <= 1) {
          return NextResponse.json(
            { success: false, message: "Cannot deactivate the last active owner." },
            { status: 400 }
          );
        }
      }
    }

    if ("role" in updates && updates.role === "admin") {
      const { data: target } = await supabaseAdmin
        .schema("recruitment")
        .from("admin_users")
        .select("role, is_active")
        .eq("id", id)
        .maybeSingle();

      if (target?.role === "owner" && target?.is_active) {
        const { count } = await supabaseAdmin
          .schema("recruitment")
          .from("admin_users")
          .select("id", { count: "exact", head: true })
          .eq("role", "owner")
          .eq("is_active", true);

        if ((count ?? 0) <= 1) {
          return NextResponse.json(
            { success: false, message: "Cannot demote the last active owner." },
            { status: 400 }
          );
        }
      }
    }

    const { data, error } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .update(updates)
      .eq("id", id)
      .select("id, email, full_name, role, is_primary_owner, is_active, created_at")
      .single();

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, user: data });
  } catch (error) {
    console.error("[api/admin/users/[id]:PATCH]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  const ownerRequired = await requireOwnerSession();
  if (ownerRequired) return ownerRequired;

  try {
    const { id } = await context.params;
    const supabaseAdmin = getSupabaseAdminClient();

    const { data: target } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .select("email, role, is_active, is_primary_owner")
      .eq("id", id)
      .maybeSingle();

    const configuredPrimaryOwnerEmail = process.env.ADMIN_PORTAL_EMAIL?.trim().toLowerCase();
    const isConfiguredPrimaryOwner =
      Boolean(configuredPrimaryOwnerEmail) &&
      target?.email?.trim().toLowerCase() === configuredPrimaryOwnerEmail;

    if (target?.is_primary_owner || isConfiguredPrimaryOwner) {
      return NextResponse.json(
        { success: false, message: "Primary owner account cannot be deleted." },
        { status: 400 }
      );
    }

    if (target?.role === "owner" && target?.is_active) {
      const { count } = await supabaseAdmin
        .schema("recruitment")
        .from("admin_users")
        .select("id", { count: "exact", head: true })
        .eq("role", "owner")
        .eq("is_active", true);

      if ((count ?? 0) <= 1) {
        return NextResponse.json(
          { success: false, message: "Cannot delete the last active owner." },
          { status: 400 }
        );
      }
    }

    const { error } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/admin/users/[id]:DELETE]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
