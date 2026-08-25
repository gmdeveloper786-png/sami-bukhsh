import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { message: "Too many enquiries were submitted. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "The submitted form could not be read." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please review the form and try again." }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ message: "Spam check failed." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json(
      { message: "Email delivery is not configured yet. Please use the email address or phone number shown on this page." },
      { status: 503 },
    );
  }

  const { name, email, phone, organization, enquiryType, message } = parsed.data;
  const emailText = [
    `New website enquiry from ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    organization ? `Organisation: ${organization}` : null,
    `Enquiry type: ${enquiryType}`,
    "",
    message,
  ].filter((line) => line !== null).join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${enquiryType} - ${name}`,
        text: emailText,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ message: "Email delivery failed. Please try the direct email or phone options." }, { status: 502 });
    }
    return NextResponse.json({ message: "Your enquiry has been sent." });
  } catch {
    return NextResponse.json({ message: "Email delivery is temporarily unavailable. Please try again later." }, { status: 502 });
  }
}
