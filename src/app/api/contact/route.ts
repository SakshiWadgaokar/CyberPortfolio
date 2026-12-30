import { NextRequest, NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

export const runtime = "nodejs";

const MAX_PAYLOAD_BYTES = 10_240;
const MIN_ELAPSED_MS = 1_500;
const RATE_LIMIT_WINDOW_MS = 900_000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_ENTRIES = 500;
const RESEND_ENDPOINT = "https://api.resend.com/emails";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
  elapsedMs?: unknown;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const rateLimitStore = new Map<string, number[]>();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function sanitizeIpCandidate(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9.:%-]/g, "")
    .slice(0, 64);
  return cleaned || null;
}

function getClientIp(req: NextRequest): string {
  const vercelIp = sanitizeIpCandidate(
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]
  );
  if (vercelIp) return vercelIp;

  const cfIp = sanitizeIpCandidate(req.headers.get("cf-connecting-ip"));
  if (cfIp) return cfIp;

  const realIp = sanitizeIpCandidate(req.headers.get("x-real-ip"));
  if (realIp) return realIp;

  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const lastIp = sanitizeIpCandidate(parts[parts.length - 1]);
    if (lastIp) return lastIp;
  }

  return "local";
}

async function readBodyWithinLimit(
  req: NextRequest,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; reason: "too_large" | "read_error" }> {
  const body = req.body;
  if (!body) {
    return { ok: true, text: "" };
  }

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "read_error" };
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(combined) };
  } catch {
    return { ok: false, reason: "read_error" };
  }
}

function normalizeHostname(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return "";

  // Handle IPv6 hosts like [::1]:3000
  if (trimmed.startsWith("[")) {
    const endBracket = trimmed.indexOf("]");
    if (endBracket !== -1) {
      return trimmed.slice(1, endBracket);
    }
  }

  const colonIndex = trimmed.indexOf(":");
  return colonIndex === -1 ? trimmed : trimmed.slice(0, colonIndex);
}

function isLoopbackHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function isSameOriginAllowed(req: NextRequest): boolean {
  const originHeader = req.headers.get("origin");
  if (!originHeader) return true;

  let originHostname: string;
  try {
    originHostname = new URL(originHeader).hostname.toLowerCase();
  } catch {
    return false;
  }

  const hostHeader = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
  const hostHostname = normalizeHostname(hostHeader.split(",")[0] ?? "");

  if (!hostHostname) return false;
  if (originHostname === hostHostname) return true;
  if (isLoopbackHost(originHostname) && isLoopbackHost(hostHostname)) return true;

  return false;
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSeconds: number } {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Prune expired timestamps and empty entries
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const active = timestamps.filter((ts) => ts > windowStart);
    if (active.length === 0) {
      rateLimitStore.delete(key);
    } else if (active.length !== timestamps.length) {
      rateLimitStore.set(key, active);
    }
  }

  // Enforce bounded map size by evicting oldest tracked entry
  if (!rateLimitStore.has(ip) && rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey !== undefined) {
      rateLimitStore.delete(oldestKey);
    }
  }

  const existing = rateLimitStore.get(ip) ?? [];
  const active = existing.filter((ts) => ts > windowStart);

  if (active.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = active[0] ?? now;
    const retryAfterMs = Math.max(1_000, oldestInWindow + RATE_LIMIT_WINDOW_MS - now);
    rateLimitStore.set(ip, active);
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1_000),
    };
  }

  active.push(now);
  // Refresh insertion order for FIFO/LRU-style eviction
  rateLimitStore.delete(ip);
  rateLimitStore.set(ip, active);

  return { allowed: true, retryAfterSeconds: 0 };
}

function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  // Strip ASCII control chars, line/paragraph separators, and Unicode bidi overrides
  return value
    .replace(/[\u0000-\u001F\u007F\u2028\u2029\u202A-\u202E\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMultiline(value: unknown): string {
  if (typeof value !== "string") return "";
  // Normalize line endings and strip ASCII control chars except \n, \r, and \t
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function validateContactFields(
  name: string,
  email: string,
  subject: string,
  message: string
): FieldErrors {
  const fieldErrors: FieldErrors = {};

  if (name.length < 2 || name.length > 80) {
    fieldErrors.name = "Please enter your name (2–80 characters).";
  }

  if (!email || email.length > 120 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address (up to 120 characters).";
  }

  if (subject.length < 3 || subject.length > 120) {
    fieldErrors.subject = "Please enter a subject (3–120 characters).";
  }

  if (message.length < 10 || message.length > 2_000) {
    fieldErrors.message = "Please enter a message (10–2,000 characters).";
  }

  return fieldErrors;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const contentType = req.headers.get("content-type")?.toLowerCase() ?? "";
  const mediaType = contentType.split(";", 1)[0]?.trim();
  if (mediaType !== "application/json") {
    return jsonResponse(
      { ok: false, error: "Unsupported media type. Expected application/json." },
      415
    );
  }

  if (!isSameOriginAllowed(req)) {
    return jsonResponse(
      { ok: false, error: "Cross-origin requests are not permitted." },
      403
    );
  }

  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_PAYLOAD_BYTES) {
      return jsonResponse(
        { ok: false, error: "Payload too large. Please keep your message concise." },
        413
      );
    }
  }

  const ip = getClientIp(req);
  const rateLimit = checkRateLimit(ip, Date.now());
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: "Too many messages submitted recently. Please wait before trying again.",
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) }
    );
  }

  const bodyResult = await readBodyWithinLimit(req, MAX_PAYLOAD_BYTES);
  if (!bodyResult.ok) {
    if (bodyResult.reason === "too_large") {
      return jsonResponse(
        { ok: false, error: "Payload too large. Please keep your message concise." },
        413
      );
    }
    return jsonResponse({ ok: false, error: "Unable to read request body." }, 400);
  }

  const rawBody = bodyResult.text;

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonResponse({ ok: false, error: "Invalid request format." }, 400);
  }

  const payload = parsed as ContactPayload;

  // Honeypot: silently succeed without dispatching anything
  if (typeof payload.company === "string" && payload.company.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  // Timing check against automated instant submissions
  if (
    typeof payload.elapsedMs === "number" &&
    Number.isFinite(payload.elapsedMs) &&
    payload.elapsedMs < MIN_ELAPSED_MS
  ) {
    return jsonResponse(
      { ok: false, error: "Please take a moment before submitting." },
      400
    );
  }

  const name = sanitizeSingleLine(payload.name);
  const email = sanitizeSingleLine(payload.email);
  const subject = sanitizeSingleLine(payload.subject);
  const message = sanitizeMultiline(payload.message);

  const fieldErrors = validateContactFields(name, email, subject, message);
  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      400
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return jsonResponse(
      {
        ok: false,
        fallback: "mailto",
        error:
          "Direct server email delivery is not configured yet. Please send your message directly using your email app below.",
      },
      503
    );
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const plainTextBody = [
    "New portfolio inquiry received.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(8_000),
      body: JSON.stringify({
        from: fromAddress,
        to: [portfolioData.profile.email],
        reply_to: email,
        subject,
        text: plainTextBody,
      }),
    });

    if (!response.ok) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Email delivery service is temporarily unavailable. Please try again later or email directly.",
        },
        502
      );
    }

    return jsonResponse(
      { ok: true, message: "Thank you — your message has been sent." },
      200
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          "Unable to reach the email delivery service. Please try again later or email directly.",
      },
      502
    );
  }
}
