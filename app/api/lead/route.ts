import { NextResponse } from "next/server";
import { getDataProvider, type LeadInput } from "@/lib/dataProvider";
import { applyRateLimit } from "@/lib/rateLimit";

const FIELD_LIMITS = {
  name: 80,
  email: 120,
  company: 120,
  message: 2000,
  website: 120,
} as const;

const RATE_LIMIT = {
  limit: 5,
  windowMs: 10 * 60 * 1000,
} as const;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  return origin === new URL(request.url).origin;
}

function getClientIdentifier(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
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

function exceedsFieldLimit(payload: ReturnType<typeof normalizePayload>) {
  return (
    payload.name.length > FIELD_LIMITS.name ||
    payload.email.length > FIELD_LIMITS.email ||
    payload.company.length > FIELD_LIMITS.company ||
    payload.message.length > FIELD_LIMITS.message ||
    payload.website.length > FIELD_LIMITS.website
  );
}

function buildRateLimitHeaders(result: ReturnType<typeof applyRateLimit>) {
  return {
    "X-RateLimit-Limit": String(RATE_LIMIT.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.resetAt / 1000)),
  };
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { success: false, error: "Origin not allowed." },
        { status: 403 },
      );
    }

    const rateLimitResult = applyRateLimit(getClientIdentifier(request), RATE_LIMIT);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many submissions. Please try again later." },
        {
          status: 429,
          headers: buildRateLimitHeaders(rateLimitResult),
        },
      );
    }

    const rawBody = (await request.json()) as Partial<LeadInput>;
    const payload = normalizePayload(rawBody);

    if (payload.website) {
      return NextResponse.json(
        { success: true },
        {
          status: 200,
          headers: buildRateLimitHeaders(rateLimitResult),
        },
      );
    }

    if (!payload.name || !payload.email) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        {
          status: 400,
          headers: buildRateLimitHeaders(rateLimitResult),
        },
      );
    }

    if (!isValidEmail(payload.email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        {
          status: 400,
          headers: buildRateLimitHeaders(rateLimitResult),
        },
      );
    }

    if (exceedsFieldLimit(payload)) {
      return NextResponse.json(
        { success: false, error: "One or more fields are too long." },
        {
          status: 400,
          headers: buildRateLimitHeaders(rateLimitResult),
        },
      );
    }

    const delay = 500 + Math.floor(Math.random() * 501);
    await wait(delay);

    const provider = await getDataProvider();
    const record = await provider.createLead(payload);

    console.info("[api/lead] Lead submitted", {
      id: record.id,
      createdAt: record.createdAt,
      hasCompany: Boolean(record.company),
      hasMessage: Boolean(record.message),
    });

    return NextResponse.json({
      success: true,
      message: "Thanks. We will reach out shortly.",
    }, {
      headers: buildRateLimitHeaders(rateLimitResult),
    });
  } catch (error) {
    console.error("[api/lead] Failed to create lead", error);

    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
