import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.log("[api/contact]", parsed.data);

    return NextResponse.json({ success: true, message: "Contact request received." });
  } catch (error) {
    console.error("[api/contact]", error);
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 500 });
  }
}
