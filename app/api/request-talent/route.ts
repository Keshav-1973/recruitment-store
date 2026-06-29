import { NextResponse } from "next/server";
import { requestTalentSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = requestTalentSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.log("[api/request-talent]", parsed.data);

    return NextResponse.json({ success: true, message: "Talent request received." });
  } catch (error) {
    console.error("[api/request-talent]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
