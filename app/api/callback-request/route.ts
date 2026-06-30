import { NextResponse } from "next/server";
import { footerCallbackSchema } from "@/lib/validation";
import { getSupabaseAdminClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = footerCallbackSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();

    const { error } = await supabaseAdmin
      .schema("recruitment")
      .from("callback_requests")
      .insert({
        email: parsed.data.email,
        source: "footer",
      });

    if (error) {
      console.error("[api/callback-request:insert]", error);
      return NextResponse.json(
        { success: false, message: "Could not save callback request." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Callback request received." });
  } catch (error) {
    console.error("[api/callback-request]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
