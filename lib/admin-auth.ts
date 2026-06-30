import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { getSupabaseAdminClient } from "@/lib/supabase";

const ADMIN_COOKIE_NAME = "hb_admin_session";

type SessionRow = {
  id: string;
  admin_user_id: string | null;
  email: string;
  expires_at: string;
  revoked_at: string | null;
};

type AdminUserRole = "owner" | "admin";

type AdminUserRoleRow = {
  role: AdminUserRole;
};

export function hashAdminSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export type AdminSessionInfo = {
  isAuthenticated: boolean;
  adminUserId: string | null;
  email: string | null;
  sessionId: string | null;
  role: AdminUserRole | null;
  isOwner: boolean;
};

export async function getAdminSessionInfo(): Promise<AdminSessionInfo> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token) {
    return {
      isAuthenticated: false,
      adminUserId: null,
      email: null,
      sessionId: null,
      role: null,
      isOwner: false,
    };
  }

  const supabaseAdmin = getSupabaseAdminClient();
  const tokenHash = hashAdminSessionToken(token);

  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("admin_sessions")
    .select("id, admin_user_id, email, expires_at, revoked_at")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (error || !data) {
    return {
      isAuthenticated: false,
      adminUserId: null,
      email: null,
      sessionId: null,
      role: null,
      isOwner: false,
    };
  }

  const session = data as SessionRow;
  const now = new Date();
  const expiresAt = new Date(session.expires_at);

  if (session.revoked_at || Number.isNaN(expiresAt.getTime()) || expiresAt <= now) {
    return {
      isAuthenticated: false,
      adminUserId: null,
      email: null,
      sessionId: null,
      role: null,
      isOwner: false,
    };
  }

  let role: AdminUserRole | null = null;

  if (session.admin_user_id) {
    const { data: userData, error: userError } = await supabaseAdmin
      .schema("recruitment")
      .from("admin_users")
      .select("role")
      .eq("id", session.admin_user_id)
      .maybeSingle();

    if (!userError && userData) {
      role = (userData as AdminUserRoleRow).role;
    }
  }

  const configuredOwnerEmail = process.env.ADMIN_PORTAL_EMAIL?.trim().toLowerCase();
  const isLegacyOwner =
    !session.admin_user_id &&
    Boolean(configuredOwnerEmail) &&
    session.email.trim().toLowerCase() === configuredOwnerEmail;

  const isOwner = role === "owner" || isLegacyOwner;

  return {
    isAuthenticated: true,
    adminUserId: session.admin_user_id,
    email: session.email,
    sessionId: session.id,
    role,
    isOwner,
  };
}

export async function isAdminSession() {
  const session = await getAdminSessionInfo();
  return session.isAuthenticated;
}

export async function requireAdminSession() {
  const allowed = await isAdminSession();

  if (!allowed) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  return null;
}

export async function requireOwnerSession() {
  const session = await getAdminSessionInfo();

  if (!session.isAuthenticated) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  if (!session.isOwner) {
    return Response.json({ success: false, message: "Owner access required." }, { status: 403 });
  }

  return null;
}

export { ADMIN_COOKIE_NAME };