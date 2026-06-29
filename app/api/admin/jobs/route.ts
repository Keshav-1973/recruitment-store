import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { requireAdminSession } from "@/lib/admin-auth";
import { getSupabaseAdminClient } from "@/lib/supabase";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function generateRandomJobId() {
  return randomInt(1000000000, 10000000000).toString();
}

async function isJobIdTaken(supabaseAdmin: ReturnType<typeof getSupabaseAdminClient>, jobId: string) {
  const { data, error } = await supabaseAdmin
    .schema("recruitment")
    .from("jobs")
    .select("id")
    .eq("job_id", jobId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return Boolean(data?.id);
}

export async function POST(request: Request) {
  const unauthorized = await requireAdminSession();
  if (unauthorized) return unauthorized;

  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const payload = await request.json();

    const requestedJobId = String(payload?.jobId ?? "").trim();
    const title = String(payload?.title ?? "").trim();
    const company = String(payload?.company ?? "").trim();
    const location = String(payload?.location ?? "").trim();
    const category = String(payload?.category ?? "").trim();
    const type = String(payload?.type ?? "").trim();
    const summary = String(payload?.summary ?? "").trim();
    const description = String(payload?.description ?? "").trim();
    const responsibilities = Array.isArray(payload?.responsibilities)
      ? payload.responsibilities.map((item: unknown) => String(item).trim()).filter(Boolean)
      : [];
    const requirements = Array.isArray(payload?.requirements)
      ? payload.requirements.map((item: unknown) => String(item).trim()).filter(Boolean)
      : [];
    const benefits = Array.isArray(payload?.benefits)
      ? payload.benefits.map((item: unknown) => String(item).trim()).filter(Boolean)
      : [];

    if (!title || !company || !location || !category || !type || !summary || !description) {
      return NextResponse.json({ success: false, message: "Missing required fields." }, { status: 400 });
    }

    let jobId = "";

    if (requestedJobId) {
      if (!/^\d{10}$/.test(requestedJobId)) {
        return NextResponse.json(
          { success: false, message: "Job ID must be exactly 10 digits." },
          { status: 400 }
        );
      }

      const taken = await isJobIdTaken(supabaseAdmin, requestedJobId);
      if (taken) {
        return NextResponse.json(
          { success: false, message: "Job ID already exists. Generate a new one." },
          { status: 400 }
        );
      }

      jobId = requestedJobId;
    } else {
      for (let attempt = 0; attempt < 20; attempt += 1) {
        const candidate = generateRandomJobId();
        const taken = await isJobIdTaken(supabaseAdmin, candidate);
        if (!taken) {
          jobId = candidate;
          break;
        }
      }

      if (!jobId) {
        return NextResponse.json(
          { success: false, message: "Could not generate a unique Job ID. Try again." },
          { status: 500 }
        );
      }
    }

    // Tie route slug uniqueness to job_id so duplicate titles do not clash.
    const slugBase = String(payload?.slug || title).trim();
    const slug = slugify(`${slugBase}-${jobId}`);

    const { data, error } = await supabaseAdmin
      .schema("recruitment")
      .from("jobs")
      .insert({
        job_id: jobId,
        slug,
        title,
        company,
        location,
        category,
        type,
        summary,
        description,
        responsibilities,
        requirements,
        benefits,
        posted_date: new Date().toISOString().slice(0, 10),
        is_published: true,
      })
      .select("id, job_id, title, company, location, category, type, summary, is_published")
      .single();

    if (error) {
      return NextResponse.json({ success: false, message: error.message }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/jobs");

    return NextResponse.json({ success: true, job: data });
  } catch (error) {
    console.error("[api/admin/jobs:POST]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}