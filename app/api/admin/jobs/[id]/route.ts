import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const unauthorized = await requireAdminSession();
  if (unauthorized) return unauthorized;

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const { id } = await context.params;
    const payload = await request.json();

    const updatePayload: Record<string, unknown> = {};

    if (typeof payload?.isPublished === "boolean") {
      updatePayload.is_published = payload.isPublished;
    }

    if (typeof payload?.title === "string") updatePayload.title = payload.title.trim();
    if (typeof payload?.company === "string") updatePayload.company = payload.company.trim();
    if (typeof payload?.location === "string") updatePayload.location = payload.location.trim();
    if (typeof payload?.category === "string") updatePayload.category = payload.category.trim();
    if (typeof payload?.type === "string") updatePayload.type = payload.type.trim();
    if (typeof payload?.summary === "string") updatePayload.summary = payload.summary.trim();
    if (typeof payload?.description === "string") updatePayload.description = payload.description.trim();

    if (Array.isArray(payload?.responsibilities)) {
      updatePayload.responsibilities = payload.responsibilities.map((item: unknown) => String(item).trim()).filter(Boolean);
    }
    if (Array.isArray(payload?.requirements)) {
      updatePayload.requirements = payload.requirements.map((item: unknown) => String(item).trim()).filter(Boolean);
    }
    if (Array.isArray(payload?.benefits)) {
      updatePayload.benefits = payload.benefits.map((item: unknown) => String(item).trim()).filter(Boolean);
    }

    const { error } = await supabaseAdmin
      .schema("recruitment")
      .from("jobs")
      .update(updatePayload)
      .eq("id", id);

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/jobs");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/admin/jobs/[id]:PATCH]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdminSession();
  if (unauthorized) return unauthorized;

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const { id } = await context.params;

    const { error } = await supabaseAdmin.schema("recruitment").from("jobs").delete().eq("id", id);

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/jobs");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api/admin/jobs/[id]:DELETE]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}