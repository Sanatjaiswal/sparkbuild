import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

interface ContactPayload {
  firstName?: string;
  lastName?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  jobTitle?: string;
  portfolioUrl?: string;
  source?: "contact" | "career";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getHospitalReceiverEmail(): string {
  if (process.env.CONTACT_RECEIVER_EMAIL) {
    return process.env.CONTACT_RECEIVER_EMAIL.trim();
  }
  try {
    const cmsPath = path.join(process.cwd(), "data", "cms_content.json");
    if (fs.existsSync(cmsPath)) {
      const cms = JSON.parse(fs.readFileSync(cmsPath, "utf-8"));
      if (cms?.siteConfig?.email && typeof cms.siteConfig.email === "string") {
        return cms.siteConfig.email.trim();
      }
    }
  } catch {
    // fallback below
  }
  return "mphospital19@gmail.com";
}

function buildEmailContent(payload: {
  fullName: string;
  visitorEmail: string;
  phone: string;
  bodyText: string;
  isCareer: boolean;
  jobTitle?: string;
  portfolioUrl?: string;
}) {
  const { fullName, visitorEmail, phone, bodyText, isCareer, jobTitle, portfolioUrl } = payload;

  const subject = isCareer
    ? `MP Hospital Job Application (${jobTitle || "Hospital Role"}) - ${fullName}`
    : `MP Hospital Website Inquiry - ${fullName} (${phone})`;

  const text = [
    isCareer ? "MP HOSPITAL - NEW JOB APPLICATION" : "MP HOSPITAL - NEW WEBSITE INQUIRY",
    "==========================================",
    isCareer && jobTitle ? `Position: ${jobTitle}` : null,
    `Name: ${fullName}`,
    `Email: ${visitorEmail || "Not provided"}`,
    `Phone: ${phone || "Not provided"}`,
    isCareer && portfolioUrl ? `Resume / Link: ${portfolioUrl}` : null,
    "",
    isCareer ? "Cover Note / Experience:" : "Message:",
    bodyText || "N/A",
    "",
    "Sent from MP Hospital & Trauma Centre Website (mphospital.in)",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(visitorEmail || "Not provided");
  const safePhone = escapeHtml(phone || "Not provided");
  const safeBody = escapeHtml(bodyText || "N/A").replace(/\n/g, "<br/>");
  const safeJob = jobTitle ? escapeHtml(jobTitle) : "";
  const safeResume = portfolioUrl ? escapeHtml(portfolioUrl) : "";

  const html = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;background:#ffffff;">
      <div style="background:#008EC7;color:#ffffff;padding:18px 24px;border-bottom:4px solid #D50011;">
        <h2 style="margin:0;font-size:18px;">${isCareer ? "New Career Application" : "New Patient / Visitor Inquiry"}</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.9;">MP Hospital &amp; Trauma Centre, Beoharbagh, Jabalpur</p>
      </div>
      <div style="padding:20px 24px;color:#111827;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          ${safeJob ? `<tr><td style="padding:6px 0;color:#6b7280;width:130px;"><strong>Position:</strong></td><td style="padding:6px 0;">${safeJob}</td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#6b7280;width:130px;"><strong>Name:</strong></td><td style="padding:6px 0;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;color:#6b7280;"><strong>Phone:</strong></td><td style="padding:6px 0;"><a href="tel:${safePhone}" style="color:#008EC7;font-weight:700;">${safePhone}</a></td></tr>
          <tr><td style="padding:6px 0;color:#6b7280;"><strong>Email:</strong></td><td style="padding:6px 0;">${safeEmail}</td></tr>
          ${safeResume ? `<tr><td style="padding:6px 0;color:#6b7280;"><strong>Resume Link:</strong></td><td style="padding:6px 0;"><a href="${safeResume}">${safeResume}</a></td></tr>` : ""}
        </table>
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:14px;">
          <strong style="display:block;margin-bottom:6px;color:#374151;font-size:12px;text-transform:uppercase;">${isCareer ? "Experience / Note" : "Message"}</strong>
          <div>${safeBody}</div>
        </div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function sendViaSmtp(params: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const gmailUser = (process.env.GMAIL_USER || params.to).trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "").trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (gmailPass) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailPass },
    });
    await transporter.sendMail({
      from: `"MP Hospital Website" <${gmailUser}>`,
      to: params.to,
      replyTo: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return { ok: true };
  }

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: `"MP Hospital Website" <${smtpUser}>`,
      to: params.to,
      replyTo: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return { ok: true };
  }

  return { ok: false, error: "SMTP not configured" };
}

async function sendViaResend(params: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY not configured" };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "MP Hospital Website <onboarding@resend.dev>",
      to: [params.to],
      reply_to: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    return { ok: false, error: `Resend HTTP ${res.status}: ${errText}` };
  }
  return { ok: true };
}

async function sendViaWeb3Forms(params: {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
}): Promise<{ ok: boolean; error?: string }> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return { ok: false, error: "WEB3FORMS_ACCESS_KEY not configured" };

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: params.subject,
      from_name: "MP Hospital Website",
      name: params.name,
      email: params.email || "noreply@mphospital.in",
      replyto: params.email || undefined,
      phone: params.phone,
      message: params.message,
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    return { ok: false, error: data?.message || `Web3Forms HTTP ${res.status}` };
  }
  return { ok: true };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;
    const fullName =
      body.name?.trim() ||
      `${body.firstName || ""} ${body.lastName || ""}`.trim();
    const visitorEmail = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const message = (body.message || "").trim();
    const isCareer = body.source === "career";

    if (!fullName || !phone || (!message && !isCareer)) {
      return NextResponse.json(
        { success: false, emailSent: false, error: "Name, phone, and message are required." },
        { status: 400 }
      );
    }

    const recipientEmail = getHospitalReceiverEmail();
    const { subject, text, html } = buildEmailContent({
      fullName,
      visitorEmail,
      phone,
      bodyText: message,
      isCareer,
      jobTitle: body.jobTitle?.trim(),
      portfolioUrl: body.portfolioUrl?.trim(),
    });

    let emailSent = false;
    let provider: string | null = null;
    const errors: string[] = [];

    if (process.env.GMAIL_APP_PASSWORD || (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)) {
      try {
        const res = await sendViaSmtp({
          to: recipientEmail,
          replyTo: visitorEmail || undefined,
          subject,
          text,
          html,
        });
        if (res.ok) {
          emailSent = true;
          provider = "smtp";
        } else if (res.error) {
          errors.push(res.error);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }

    if (!emailSent && process.env.RESEND_API_KEY) {
      try {
        const res = await sendViaResend({
          to: recipientEmail,
          replyTo: visitorEmail || undefined,
          subject,
          text,
          html,
        });
        if (res.ok) {
          emailSent = true;
          provider = "resend";
        } else if (res.error) {
          errors.push(res.error);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }

    if (!emailSent && process.env.WEB3FORMS_ACCESS_KEY) {
      try {
        const res = await sendViaWeb3Forms({
          name: fullName,
          email: visitorEmail,
          phone,
          message: text,
          subject,
        });
        if (res.ok) {
          emailSent = true;
          provider = "web3forms";
        } else if (res.error) {
          errors.push(res.error);
        }
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }

    const needsConfig =
      !process.env.GMAIL_APP_PASSWORD &&
      !(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) &&
      !process.env.RESEND_API_KEY &&
      !process.env.WEB3FORMS_ACCESS_KEY;

    return NextResponse.json({
      success: true,
      emailSent,
      provider,
      recipientEmail,
      needsConfig,
      error: errors.length > 0 ? errors.join(" | ") : needsConfig ? "Email credentials not configured yet" : null,
    });
  } catch (err) {
    console.error("Contact email API error:", err);
    return NextResponse.json(
      { success: false, emailSent: false, error: "Failed to process contact inquiry." },
      { status: 500 }
    );
  }
}
