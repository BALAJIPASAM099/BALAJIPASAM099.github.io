import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { status: "error", message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { status: "error", message: "Please provide your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { status: "error", message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!subject || subject.length < 2) {
    return NextResponse.json(
      { status: "error", message: "Please include a subject." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10) {
    return NextResponse.json(
      { status: "error", message: "Message must be at least 10 characters long." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL || "balajipasam099@gmail.com";

  // Option 1: Forward to configured webhook (e.g., Formspree, Slack, Discord, custom endpoint)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { status: "error", message: "Upstream delivery failed. Please email directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        status: "sent",
        message: "Your message has been delivered successfully.",
      });
    } catch {
      return NextResponse.json(
        { status: "error", message: "Could not reach delivery webhook." },
        { status: 502 }
      );
    }
  }

  // Option 2: Send via Resend API when RESEND_API_KEY is configured
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { status: "error", message: "Email service rejected the request. Please email directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        status: "sent",
        message: "Your message has been sent successfully.",
      });
    } catch {
      return NextResponse.json(
        { status: "error", message: "Failed to connect to email service." },
        { status: 502 }
      );
    }
  }

  // Honest unconfigured response — never fake a successful delivery
  return NextResponse.json(
    {
      status: "not_configured",
      message:
        "Automated form delivery is not configured on this server yet (set RESEND_API_KEY or CONTACT_WEBHOOK_URL in .env.local). Use the direct email button below to send your message.",
    },
    { status: 503 }
  );
}
