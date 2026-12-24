import { NextResponse } from "next/server";
import { ENQUIRY_INTERESTS } from "@/data/site";

export interface ContactPayload {
  name: string;
  organisation?: string;
  email: string;
  interest: string;
  message: string;
  sourcePage?: string;
  website?: string; // Honeypot field
}

export interface ContactApiResponse {
  ok: boolean;
  referenceId?: string;
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "interest" | "message", string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let body: Record<string, unknown>;

    if (contentType.includes("application/json")) {
      body = (await request.json()) as Record<string, unknown>;
    } else if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
    } else {
      return NextResponse.json<ContactApiResponse>(
        {
          ok: false,
          message: "Unsupported request format. Please submit the form again.",
        },
        { status: 415 }
      );
    }

    // Silently accept honeypot submissions without processing
    const honeypot = sanitize(body.website, 100);
    if (honeypot.length > 0) {
      return NextResponse.json<ContactApiResponse>(
        {
          ok: true,
          referenceId: "HX-RECEIVED",
          message: "Thank you. Your enquiry has been received.",
        },
        { status: 200 }
      );
    }

    const name = sanitize(body.name, 120);
    const organisation = sanitize(body.organisation, 160);
    const email = sanitize(body.email, 180);
    const interest = sanitize(body.interest, 120);
    const message = sanitize(body.message, 3000);
    const sourcePage = sanitize(body.sourcePage, 80) || "/";

    const fieldErrors: ContactApiResponse["fieldErrors"] = {};

    if (name.length < 2) {
      fieldErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!EMAIL_PATTERN.test(email)) {
      fieldErrors.email =
        "Please enter a valid email address in the format name@organisation.com.";
    }

    const allowedInterests = new Set<string>(ENQUIRY_INTERESTS);
    if (!interest || !allowedInterests.has(interest)) {
      fieldErrors.interest = "Please select a valid area of interest.";
    }

    if (message.length < 15) {
      fieldErrors.message =
        "Please provide a brief summary of your enquiry (at least 15 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json<ContactApiResponse>(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `HX-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Structured server-side enquiry record (ready for SMTP / CRM integration [CLIENT TO CONFIRM])
    console.info("[HEDEXCO Enquiry Received]", {
      referenceId,
      receivedAt: new Date().toISOString(),
      sourcePage,
      name,
      organisation: organisation || "(not provided)",
      email,
      interest,
      messageLength: message.length,
    });

    return NextResponse.json<ContactApiResponse>(
      {
        ok: true,
        referenceId,
        message:
          "Thank you for contacting HEDEXCO™. Your enquiry has been logged and our team will respond to your email address.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[HEDEXCO Enquiry Error]", error);
    return NextResponse.json<ContactApiResponse>(
      {
        ok: false,
        message:
          "We could not submit your enquiry right now due to a server error. Please try again or email abhishek@hedexco.net directly.",
      },
      { status: 500 }
    );
  }
}
