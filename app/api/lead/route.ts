import { NextResponse } from "next/server";
import { getDataProvider, type LeadInput } from "@/lib/dataProvider";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizePayload(body: Partial<LeadInput>) {
  return {
    name: body.name?.trim() ?? "",
    email: body.email?.trim() ?? "",
    company: body.company?.trim() ?? "",
    message: body.message?.trim() ?? "",
    website: body.website?.trim() ?? "",
  };
}

export async function POST(request: Request) {
  try {
    const rawBody = (await request.json()) as Partial<LeadInput>;
    const payload = normalizePayload(rawBody);

    if (payload.website) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    if (!payload.name || !payload.email) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        { status: 400 },
      );
    }

    if (!isValidEmail(payload.email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const delay = 500 + Math.floor(Math.random() * 501);
    await wait(delay);

    const provider = await getDataProvider();
    const record = await provider.createLead(payload);

    console.info("[api/lead] Lead submitted", record);

    return NextResponse.json({
      success: true,
      message: "Thanks. We will reach out shortly.",
    });
  } catch (error) {
    console.error("[api/lead] Failed to create lead", error);

    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

