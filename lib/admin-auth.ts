import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "hb_admin_session";
const ADMIN_COOKIE_VALUE = "active";

export async function isAdminSession() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === ADMIN_COOKIE_VALUE;
}

export async function requireAdminSession() {
  const allowed = await isAdminSession();

  if (!allowed) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  return null;
}

export { ADMIN_COOKIE_NAME, ADMIN_COOKIE_VALUE };