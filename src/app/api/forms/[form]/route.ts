import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import {
  formConfig,
  isFormKind,
  parseSubmission,
  type FormKind,
} from "@/lib/forms";
import { insertRow, isSupabaseConfigured } from "@/lib/supabase";
import { clientIp, hashIp, isSameOriginRequest } from "@/lib/request";
import { site } from "@/content/site";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 32_000;

const successMessages: Record<FormKind, string> = {
  contact:
    "Thank you — your message has been recorded. Our team will respond using the email address you gave.",
  volunteer:
    "Thank you for offering your time. We have recorded your interest and will follow up with the next steps and any vetting requirements.",
  partner:
    "Thank you — your partnership enquiry has been recorded. We will respond with a short scope and a named contact.",
  institutional:
    "Thank you — your institutional enquiry has been recorded. We will respond with due-diligence information through a verified channel.",
  "donation-notify":
    "Thank you — we have recorded your interest and will contact you when the giving route you selected is live and tested.",
  safeguarding:
    "Your concern has been recorded and routed to the safeguarding reviewer. If someone is in immediate danger, contact the Kenyan emergency services now.",
  accessibility:
    "Thank you — your accessibility report has been recorded. We aim to acknowledge these reports within five working days.",
  newsletter:
    "You are subscribed. We will only send updates, and every message will include an unsubscribe link.",
};

function reference(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `BBVF-${date}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

function noStore(body: unknown, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ form: string }> },
) {
  const { form } = await context.params;

  if (!isFormKind(form)) {
    return noStore({ ok: false, error: "Unknown form." }, 404);
  }

  if (!(await isSameOriginRequest())) {
    return noStore({ ok: false, error: "Request rejected." }, 403);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_BODY_BYTES) {
    return noStore({ ok: false, error: "Submission is too large." }, 413);
  }

  const ip = await clientIp();
  const limit = rateLimit(`form:${form}:${ip}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });
  if (!limit.ok) {
    return noStore(
      {
        ok: false,
        error:
          "Too many submissions from this connection. Please try again in a few minutes.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return noStore({ ok: false, error: "Could not read the submission." }, 400);
  }

  if (text.length > MAX_BODY_BYTES) {
    return noStore({ ok: false, error: "Submission is too large." }, 413);
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return noStore({ ok: false, error: "Invalid submission." }, 400);
  }

  if (typeof json !== "object" || json === null || Array.isArray(json)) {
    return noStore({ ok: false, error: "Invalid submission." }, 400);
  }

  const candidate = json as Record<string, unknown>;

  // Honeypot: a real person never fills a hidden field. Answer 201 so bots
  // cannot distinguish a silent rejection from success.
  if (typeof candidate.website === "string" && candidate.website.trim() !== "") {
    return noStore(
      { ok: true, reference: reference(), message: successMessages[form] },
      201,
    );
  }

  // Reject implausibly fast submissions (an automated fill) without blocking
  // keyboard users, who need at least a couple of seconds to type a message.
  if (typeof candidate.startedAt === "number") {
    const elapsed = Date.now() - candidate.startedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return noStore({ ok: false, error: "Please take a moment and try again." }, 400);
    }
  }

  const parsed = parseSubmission(form, candidate);
  if (!parsed.ok) {
    return noStore(
      { ok: false, error: "Please check the highlighted fields.", fields: parsed.fields },
      422,
    );
  }

  if (!isSupabaseConfigured()) {
    // Fail closed and say so. Never pretend a submission was stored.
    console.error(
      `[forms] ${form} submission rejected: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured`,
    );
    // A safeguarding report must always have a second route. Saying only
    // "try again later" would lose a concern about a child's safety.
    const fallback =
      form === "safeguarding"
        ? ` Your report has not been saved. Please email it to ${site.contact.email} now, and call 999 or 112 if someone is in immediate danger.`
        : ` Please email ${site.contact.email} instead.`;
    return noStore(
      {
        ok: false,
        error:
          "Our secure intake store is not connected at the moment, so your message was not saved." +
          fallback,
      },
      503,
    );
  }

  const data = parsed.data;
  const ref = reference();
  const now = new Date().toISOString();
  const config = formConfig[form];

  // PostgREST rejects a payload key that is not a column on the target table,
  // so every form gets exactly the columns its own table declares. Sending one
  // shared shape here silently broke every message form on the live site.
  const values: Record<string, unknown> =
    config.table === "newsletter_subscribers"
      ? { email: data.email ?? null }
      : {
          full_name: data.fullName ?? null,
          email: data.email ?? null,
          phone: data.phone ?? null,
          message: data.message ?? null,
          ...(config.table === "contact_submissions"
            ? {
                organisation: data.organisation ?? null,
                topic: data.topic ?? null,
              }
            : config.table === "volunteer_applications"
              ? { topic: data.topic ?? null }
              : config.table === "partnership_inquiries"
                ? { organisation: data.organisation ?? null }
                : config.table === "institutional_inquiries"
                  ? {
                      organisation: data.organisation ?? null,
                      amount_band: data.amountBand || "Not specified",
                    }
                  : config.table === "donation_intents"
                    ? {
                        amount_band: data.amountBand || "Not specified",
                        payment_method: data.method || "Not specified",
                      }
                    : {}),
        };

  const row: Record<string, unknown> = {
    source_page: data.sourcePage ?? null,
    policy_version: data.policyVersion ?? "2026-11-21",
    ip_hash: hashIp(ip),
    consent: data.consent === true,
    consent_at: data.consent === true ? now : null,
    ...values,
  };

  // The newsletter list has no intake reference or user-agent column.
  if (config.table !== "newsletter_subscribers") {
    row.reference = ref;
    row.user_agent = (request.headers.get("user-agent") ?? "").slice(0, 300);
  }

  const inserted = await insertRow(config.table, row);
  if (!inserted.ok) {
    // Status only: never log the response body, which can echo submitted data.
    console.error(
      `[forms] ${form} insert failed: ${inserted.reason}${
        inserted.status ? ` (HTTP ${inserted.status})` : ""
      }`,
    );
    return noStore(
      {
        ok: false,
        error:
          `We could not record your message just now. Please try again in a few minutes, or email ${site.contact.email}${form === "safeguarding" ? " — and call 999 or 112 if someone is in immediate danger" : ""}.`,
      },
      502,
    );
  }

  return noStore(
    { ok: true, reference: ref, message: successMessages[form] },
    201,
  );
}
