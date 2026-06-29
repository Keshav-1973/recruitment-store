import { NextResponse } from "next/server";
import { applySchema, resumeSubmissionSchema } from "@/lib/validation";
import { getSupabaseAdminClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      linkedIn: String(formData.get("linkedIn") || ""),
      message: String(formData.get("message") || ""),
      jobSlug: String(formData.get("jobSlug") || ""),
      desiredRole: String(formData.get("desiredRole") || ""),
      location: String(formData.get("location") || ""),
    };

    const hasJobSlug = payload.jobSlug.length > 0;
    const schema = hasJobSlug ? applySchema : resumeSubmissionSchema;
    const parsed = schema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const resume = formData.get("resume");
    if (!resume || !(resume instanceof File)) {
      return NextResponse.json({ success: false, message: "Resume is required." }, { status: 400 });
    }

    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowed.includes(resume.type) || resume.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "Invalid resume file." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();

    const jobSlug = "jobSlug" in parsed.data ? parsed.data.jobSlug || null : null;

    const resumeBuffer = Buffer.from(await resume.arrayBuffer());
    const resumePath = `${Date.now()}-${resume.name.replace(/\s+/g, "-")}`;

    const uploadResult = await supabaseAdmin.storage
      .from("recruitment-resumes")
      .upload(resumePath, resumeBuffer, {
        contentType: resume.type,
        upsert: false,
      });

    if (uploadResult.error) {
      console.error("[api/apply:storage]", uploadResult.error);
      return NextResponse.json(
        { success: false, message: "Could not upload resume." },
        { status: 500 }
      );
    }

    const { error: insertError } = await supabaseAdmin.schema("recruitment").from("job_applications").insert({
      job_slug: jobSlug,
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      linked_in: "linkedIn" in parsed.data ? parsed.data.linkedIn || null : null,
      message: parsed.data.message || "",
      resume_path: resumePath,
      resume_name: resume.name,
      resume_type: resume.type,
      resume_size: resume.size,
    });

    if (insertError) {
      console.error("[api/apply:insert]", insertError);
      return NextResponse.json(
        { success: false, message: "Could not save application." },
        { status: 500 }
      );
    }

    console.log("[api/apply]", {
      ...parsed.data,
      resumeName: resume.name,
      resumeType: resume.type,
      resumeSize: resume.size,
    });

    return NextResponse.json({ success: true, message: "Application received." });
  } catch (error) {
    console.error("[api/apply]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
