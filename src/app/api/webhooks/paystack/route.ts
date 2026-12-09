import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { dbInsert, dbSelect, dbUpdate, eq } from "@/lib/rest";
import { verifyPaystackSignature } from "@/lib/payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Paystack webhook. The signature is checked against the raw body with the
 * secret key before anything is read, then the amount and currency are compared
 * with the stored donation. A gift is credited only from this server-to-server
 * event, never from the browser redirect back to /donate/thank-you.
 */

const MAX_BODY = 512_000;

type PaystackEvent = {
  event?: string;
  data?: {
    id?: number | string;
    reference?: string;
    transaction_reference?: string;
    status?: string;
    amount?: number;
    currency?: string;
    customer?: { email?: string };
  };
};

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY ?? null;
  const raw = await request.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ received: false }, { status: 413 });

  if (
    !verifyPaystackSignature(raw, request.headers.get("x-paystack-signature"), secret)
  ) {
    // No detail: an attacker learns nothing about why it failed.
    return NextResponse.json({ received: false }, { status: 400 });
  }

  let event: PaystackEvent;
  try {
    event = JSON.parse(raw) as PaystackEvent;
  } catch {
    return NextResponse.json({ received: false }, { status: 400 });
  }

  const data = event.data ?? {};
  const type = text(event.event);
  const reference = text(data.reference) || null;
  const eventId = data.id !== undefined ? `${type}:${data.id}` : reference ? `${type}:${reference}` : "";

  if (!type || !eventId) {
    return NextResponse.json({ received: true }, { status: 200 });
  }

  // Persist the raw event first. The unique (provider, provider_event_id)
  // constraint makes a retried delivery a no-op.
  const recorded = await dbInsert<{ id: string }>(
    "payment_events",
    {
      provider: "paystack",
      provider_event_id: eventId,
      event_type: type,
      payload: event,
      signature_verified: true,
      processed_at: new Date().toISOString(),
      donation_reference: reference,
    },
    { ignoreDuplicates: true },
  );
  if (!recorded) return NextResponse.json({ received: true }, { status: 200 });

  if (!reference) {
    await dbUpdate("payment_events", `provider_event_id=${eq(eventId)}`, {
      processing_error: "No donation reference on the event",
    });
    return NextResponse.json({ received: true }, { status: 200 });
  }

  const donation = (
    await dbSelect<{
      id: string;
      reference: string;
      amount: string;
      currency: string;
      state: string;
      donor_email: string | null;
    }>(
      "donations",
      `select=id,reference,amount,currency,state,donor_email&reference=${eq(reference)}&limit=1`,
    )
  )[0];

  if (!donation) {
    await dbUpdate("payment_events", `provider_event_id=${eq(eventId)}`, {
      processing_error: "Donation reference not found",
    });
    return NextResponse.json({ received: true }, { status: 200 });
  }

  try {
    if (type === "charge.success") {
      if (text(data.status) !== "success") {
        await dbUpdate("donations", `id=${eq(donation.id)}`, {
          notes: `Paystack charge.success received with status=${text(data.status) || "unknown"}`,
        });
        return NextResponse.json({ received: true }, { status: 200 });
      }

      const paid = Number(data.amount ?? 0);
      const expected = Math.round(Number(donation.amount) * 100);
      const paidCurrency = text(data.currency).toUpperCase();
      if (
        !Number.isFinite(paid) ||
        paid !== expected ||
        (paidCurrency && paidCurrency !== donation.currency.toUpperCase())
      ) {
        // Never credit a mismatched amount or currency; park it for a human.
        await dbUpdate("donations", `id=${eq(donation.id)}`, {
          state: "under_review",
          notes: `Paystack ${paid} ${paidCurrency || "?"} did not match expected ${expected} ${donation.currency}`,
        });
        return NextResponse.json({ received: true }, { status: 200 });
      }

      await dbUpdate("donations", `id=${eq(donation.id)}`, {
        state: "succeeded",
        provider_reference: text(data.reference) || String(data.id ?? ""),
        reconciled_at: new Date().toISOString(),
      });

      if (donation.donor_email) {
        await dbInsert("receipts", {
          donation_id: donation.id,
          sent_to: donation.donor_email,
          provider_message_id: text(data.reference) || String(data.id ?? ""),
          pdf_path: null,
        });
      }
    } else if (type === "refund.processed") {
      const refundReference = text(data.transaction_reference) || reference;
      const target = (
        await dbSelect<{ id: string; amount: string }>(
          "donations",
          `select=id,amount&provider=eq.paystack&provider_reference=${eq(
            refundReference,
          )}&limit=1`,
        )
      )[0];
      const donationId = target?.id ?? donation.id;
      const refunded = Number(data.amount ?? 0) / 100;
      await dbUpdate("donations", `id=${eq(donationId)}`, { state: "refunded" });
      if (refunded > 0) {
        await dbInsert("refunds", {
          donation_id: donationId,
          amount: refunded,
          reason: "Refund recorded from Paystack webhook",
          provider_reference: refundReference || null,
          processed_at: new Date().toISOString(),
        });
      }
    }
  } catch {
    await dbUpdate("payment_events", `provider_event_id=${eq(eventId)}`, {
      processing_error: `Unhandled exception ${randomUUID()}`,
    });
    return NextResponse.json({ received: true }, { status: 200 });
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
