import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { ADMIN_COOKIE_NAME, hashAdminSessionToken } from "@/lib/admin-auth";
import { hashAdminPassword, verifyAdminPassword } from "@/lib/admin-password";
import { getSupabaseAdminClient } from "@/lib/supabase";

type AdminUserRow = {
  id: string;
  email: string;
  password_hash: string;
  role: "owner" | "admin";
  is_active: boolean;
};

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const email = String(payload?.email ?? "").trim().toLowerCase();
    const password = String(payload?.password ?? "");
    const configuredEmail = process.env.ADMIN_PORTAL_EMAIL?.trim().toLowerCase();
    const configuredPassword = process.env.ADMIN_PORTAL_PASSWORD;
    const hasLegacyEnvCredentials = Boolean(configuredEmail && configuredPassword);

    const supabaseAdmin = getSupabaseAdminClient();

    const { data: adminUser, error: adminUserError } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .select("id, email, password_hash, role, is_active")
      .eq("email", email)
      .maybeSingle();

    if (!adminUserError && adminUser) {
      const record = adminUser as AdminUserRow;

      if (!record.is_active) {
        return NextResponse.json({ success: false, message: "Account is inactive." }, { status: 403 });
      }

      let valid = verifyAdminPassword(password, record.password_hash);

      const canUseLegacyFallback =
        !valid &&
        hasLegacyEnvCredentials &&
        email === configuredEmail &&
        password === configuredPassword;

      if (canUseLegacyFallback) {
        const upgradedHash = hashAdminPassword(password);
        const { error: upgradeError } = await supabaseAdmin
          .schema("recruitment")
          .from("admin_users")
          .update({ password_hash: upgradedHash })
          .eq("id", record.id);

        if (upgradeError) {
          console.error("[api/admin/login:upgrade-password-hash]", upgradeError);
        }

        valid = true;
      }

      if (!valid) {
        return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
      }

      const token = randomBytes(32).toString("hex");
      const tokenHash = hashAdminSessionToken(token);
      const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString();

      const { error: sessionError } = await supabaseAdmin
        .schema("recruitment")
        .from("admin_sessions")
        .insert({
          admin_user_id: record.id,
          email: record.email,
          token_hash: tokenHash,
          expires_at: expiresAt,
        });

      if (sessionError) {
        console.error("[api/admin/login:session]", sessionError);
        return NextResponse.json({ success: false, message: "Could not start session." }, { status: 500 });
      }

      const cookieStore = await cookies();
      cookieStore.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 12,
      });

      return NextResponse.json({ success: true });
    }

    if (!hasLegacyEnvCredentials || !configuredEmail || !configuredPassword) {
      return NextResponse.json(
        { success: false, message: "Admin portal credentials are not configured." },
        { status: 500 }
      );
    }

    if (email !== configuredEmail || password !== configuredPassword) {
      return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
    }

    const { count: adminUserCount } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .select("id", { count: "exact", head: true });

    if ((adminUserCount ?? 0) === 0) {
      const { error: bootstrapError } = await supabaseAdmin
        .schema("recruitment")
        .from("admin_users")
        .insert({
          email: configuredEmail,
          full_name: "Primary Owner",
          role: "owner",
          is_primary_owner: true,
          password_hash: "legacy-env-managed",
          is_active: true,
        });

      if (bootstrapError) {
        console.error("[api/admin/login:bootstrap-owner]", bootstrapError);
      }
    }

    const token = randomBytes(32).toString("hex");
    const tokenHash = hashAdminSessionToken(token);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString();

    const { error: sessionError } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_sessions")
      .insert({
        admin_user_id: null,
        email: configuredEmail,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

    if (sessionError) {
      console.error("[api/admin/login:legacy-session]", sessionError);
      return NextResponse.json({ success: false, message: "Could not start session." }, { status: 500 });
    }

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/admin/login]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}