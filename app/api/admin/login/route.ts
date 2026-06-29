import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, ADMIN_COOKIE_VALUE } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const email = String(payload?.email ?? "").trim().toLowerCase();
    const password = String(payload?.password ?? "");

    if (!process.env.ADMIN_PORTAL_EMAIL || !process.env.ADMIN_PORTAL_PASSWORD) {
      return NextResponse.json(
        { success: false, message: "Admin portal credentials are not configured." },
        { status: 500 }
      );
    }

    const configuredEmail = process.env.ADMIN_PORTAL_EMAIL.trim().toLowerCase();
    const configuredPassword = process.env.ADMIN_PORTAL_PASSWORD;

    if (email !== configuredEmail || password !== configuredPassword) {
      return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
    }

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, ADMIN_COOKIE_VALUE, {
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