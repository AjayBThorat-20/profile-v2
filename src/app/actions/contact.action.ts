//src/app/actions/contact.action.ts
"use server";

import nodemailer from "nodemailer";
import { headers } from "next/headers";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  // Anti-spam fields (not shown to real users)
  website?: string; // honeypot - must stay empty
  formStartTime?: number; // timestamp (ms) when the form was rendered
}

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const MIN_MESSAGE_LENGTH = 10;
const MIN_SUBMIT_TIME_MS = 3000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

// Domains that are either throwaway/disposable inboxes or obvious
// placeholders (example.com, test.com, etc.) rather than real contacts.
const BLOCKED_EMAIL_DOMAINS = new Set([
  "example.com", "example.org", "example.net", "test.com", "testing.com",
  "sample.com", "domain.com", "email.test", "test.test", "asdf.com",
  "notreal.com", "fake.com", "noemail.com",
  "mailinator.com", "guerrillamail.com", "guerrillamail.info", "sharklasers.com",
  "grr.la", "trashmail.com", "trashmail.net", "temp-mail.org", "tempmail.com",
  "tempmail.net", "10minutemail.com", "10minutemail.net", "yopmail.com",
  "yopmail.net", "throwawaymail.com", "getnada.com", "fakeinbox.com",
  "dispostable.com", "mailnesia.com", "mintemail.com", "spamgourmet.com",
  "mytrashmail.com", "tempinbox.com", "discard.email", "maildrop.cc",
  "mohmal.com", "moakt.com", "emailondeck.com", "fakemailgenerator.com",
  "einrot.com", "mailcatch.com", "mailsac.com", "burnermail.io",
]);

// Local-parts that only ever show up on dummy/test submissions.
const BLOCKED_LOCAL_PARTS = new Set([
  "test", "test123", "testing", "dummy", "fake", "sample", "asdf",
  "asdfasdf", "admin", "noreply", "no-reply", "foo", "foobar", "xyz",
  "abc", "qwerty", "example", "demo", "user", "spam", "aaa", "xxx",
]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

function isValidEmail(email: string): { valid: boolean; reason?: string } {
  if (email.length > MAX_EMAIL_LENGTH) {
    return { valid: false, reason: "Please enter a valid email address" };
  }

  const emailRegex = /^[^\s@<>"'(),:;\\\[\]]+@[^\s@<>"'(),:;\\\[\]]+\.[^\s@<>"'(),:;\\\[\]]{2,}$/;
  if (!emailRegex.test(email)) {
    return { valid: false, reason: "Please enter a valid email address" };
  }

  const [localPart, domain] = email.toLowerCase().split("@");

  if (BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return { valid: false, reason: "Please use a real, reachable email address" };
  }

  if (BLOCKED_LOCAL_PARTS.has(localPart)) {
    return { valid: false, reason: "Please use a real, reachable email address" };
  }

  return { valid: true };
}

// Rejects obvious link-spam ("check out http://... http://... http://...").
function isSpammyMessage(message: string): boolean {
  const urlMatches = message.match(/https?:\/\/|www\./gi) || [];
  return urlMatches.length > 2;
}

// Best-effort in-memory rate limiter (per server instance) with bounded map size
// so forged IP headers cannot grow memory without bound.
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const MAX_RATE_LIMIT_KEYS = 1000;
const submissionLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (submissionLog.size >= MAX_RATE_LIMIT_KEYS) {
    for (const [key, times] of submissionLog.entries()) {
      const fresh = times.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        submissionLog.delete(key);
      } else {
        submissionLog.set(key, fresh);
      }
    }
    if (submissionLog.size >= MAX_RATE_LIMIT_KEYS) {
      const oldestKey = submissionLog.keys().next().value;
      if (oldestKey !== undefined) submissionLog.delete(oldestKey);
    }
  }

  const timestamps = (submissionLog.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionLog.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  submissionLog.set(ip, timestamps);
  return false;
}

export async function sendContactEmail(formData: ContactFormData) {
  try {
    if (!formData || typeof formData !== "object") {
      return {
        success: false,
        error: "Invalid submission payload.",
      };
    }

    // Extract only allowlisted fields at runtime to prevent mass assignment / type confusion.
    const rawWebsite = typeof formData.website === "string" ? formData.website.trim() : "";
    if (rawWebsite) {
      // Honeypot: pretend success so bots don't learn to avoid it.
      return {
        success: true,
        message: "Thank you! Your message has been sent successfully.",
      };
    }

    const startTime = formData.formStartTime;
    const now = Date.now();
    if (
      typeof startTime !== "number" ||
      !Number.isFinite(startTime) ||
      now - startTime < MIN_SUBMIT_TIME_MS ||
      now - startTime > MAX_FORM_AGE_MS
    ) {
      return {
        success: false,
        error: "Submission rejected. Please refresh and try again.",
      };
    }

    if (
      typeof formData.name !== "string" ||
      typeof formData.email !== "string" ||
      typeof formData.subject !== "string" ||
      typeof formData.message !== "string"
    ) {
      return {
        success: false,
        error: "All fields are required",
      };
    }

    const name = stripHeaderNewlines(formData.name);
    const email = stripHeaderNewlines(formData.email);
    const subject = stripHeaderNewlines(formData.subject);
    const message = formData.message.replace(/\0/g, "").trim();

    if (!name || !email || !subject || !message) {
      return {
        success: false,
        error: "All fields are required",
      };
    }

    if (
      name.length > MAX_NAME_LENGTH ||
      email.length > MAX_EMAIL_LENGTH ||
      subject.length > MAX_SUBJECT_LENGTH ||
      message.length > MAX_MESSAGE_LENGTH
    ) {
      return {
        success: false,
        error: "One or more fields exceed the maximum allowed length.",
      };
    }

    const emailCheck = isValidEmail(email);
    if (!emailCheck.valid) {
      return {
        success: false,
        error: emailCheck.reason,
      };
    }

    if (message.length < MIN_MESSAGE_LENGTH) {
      return {
        success: false,
        error: "Please provide a bit more detail in your message",
      };
    }

    if (isSpammyMessage(message)) {
      return {
        success: false,
        error: "Your message looks like spam. Please remove excess links and try again.",
      };
    }

    const requestHeaders = await headers();
    const ip =
      requestHeaders.get("x-forwarded-for")?.split(",")[0].trim().slice(0, 64) ||
      requestHeaders.get("x-real-ip")?.trim().slice(0, 64) ||
      "unknown";

    if (isRateLimited(ip)) {
      return {
        success: false,
        error: "You've sent several messages recently. Please wait a while before trying again.",
      };
    }

    const fromUser = process.env.FROM_EMAIL_USER;
    const fromPass = process.env.FROM_EMAIL_PASS;
    const toUser = process.env.TO_EMAIL_USER;
    if (!fromUser || !fromPass || !toUser) {
      return {
        success: false,
        error: "Contact service is temporarily unavailable. Please email directly.",
      };
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: fromUser,
        pass: fromPass,
      },
    });

    // Escape all untrusted user input before interpolating into HTML email markup
    // to prevent HTML injection / email XSS / phishing links.
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    // Email content
    const mailOptions = {
      from: fromUser,
      to: toUser,
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>

          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;">
              <strong style="color: #374151;">Name:</strong>
              <span style="color: #6b7280;">${safeName}</span>
            </p>

            <p style="margin: 10px 0;">
              <strong style="color: #374151;">Email:</strong>
              <span style="color: #6b7280;">${safeEmail}</span>
            </p>

            <p style="margin: 10px 0;">
              <strong style="color: #374151;">Subject:</strong>
              <span style="color: #6b7280;">${safeSubject}</span>
            </p>
          </div>

          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Message:</h3>
            <p style="color: #6b7280; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          </div>

          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #9ca3af; font-size: 12px;">
            <p>This email was sent from your portfolio contact form.</p>
          </div>
        </div>
      `,
      text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return {
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      error: "Failed to send message. Please try again later.",
    };
  }
}
