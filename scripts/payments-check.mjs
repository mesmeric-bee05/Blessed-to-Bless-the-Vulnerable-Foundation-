#!/usr/bin/env node
/**
 * Reports whether the payment rails are wired, without ever printing a secret.
 *
 * Run: npm run payments:check
 *
 * It exits 0 when at least one rail is fully configured, 1 when none is, so it
 * can be used as a deployment gate or a pre-launch check. Values are never
 * printed — only whether each variable is present and whether its shape is
 * plausible (a publishable Stripe key in the secret slot is a failure, not a
 * pass).
 */

const stripeKey = process.env.STRIPE_SECRET_KEY ?? "";
const stripeSecret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
const paystackKey = (process.env.PAYSTACK_SECRET_KEY ?? "").trim();
const mpesa = {
  MPESA_CONSUMER_KEY: process.env.MPESA_CONSUMER_KEY,
  MPESA_CONSUMER_SECRET: process.env.MPESA_CONSUMER_SECRET,
  MPESA_SHORTCODE: process.env.MPESA_SHORTCODE,
  MPESA_PASSKEY: process.env.MPESA_PASSKEY,
  MPESA_CALLBACK_URL: process.env.MPESA_CALLBACK_URL,
};

const ok = (value) => Boolean(value && value.trim());
const stripeKeyShape = /^(sk|rk)_(test|live)_/.test(stripeKey);
const callback = (mpesa.MPESA_CALLBACK_URL ?? "").trim();
const callbackOk =
  callback.startsWith("https://") &&
  !/localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]/i.test(callback);

const paystackKeyShape = /^sk_(test|live)_[A-Za-z0-9]{16,}$/.test(paystackKey);
const paystackReady = paystackKeyShape;
const stripeReady = stripeKeyShape && ok(stripeSecret);
const cardReady = paystackReady || stripeReady;
const mpesaReady =
  ok(mpesa.MPESA_CONSUMER_KEY) &&
  ok(mpesa.MPESA_CONSUMER_SECRET) &&
  ok(mpesa.MPESA_SHORTCODE) &&
  ok(mpesa.MPESA_PASSKEY) &&
  callbackOk;

const rows = [
  ["Card (Paystack)", "PAYSTACK_SECRET_KEY", paystackKey ? (paystackKeyShape ? "set, correct shape" : "set, WRONG shape (needs sk_test_/sk_live_)") : "missing"],
  ["Card (Stripe)", "STRIPE_SECRET_KEY", stripeKey ? (stripeKeyShape ? "set, correct shape" : "set, WRONG shape (needs sk_test_/sk_live_)") : "missing"],
  ["Card (Stripe)", "STRIPE_WEBHOOK_SECRET", ok(stripeSecret) ? "set" : "missing"],
  ["M-Pesa (Daraja)", "MPESA_CONSUMER_KEY", ok(mpesa.MPESA_CONSUMER_KEY) ? "set" : "missing"],
  ["M-Pesa (Daraja)", "MPESA_CONSUMER_SECRET", ok(mpesa.MPESA_CONSUMER_SECRET) ? "set" : "missing"],
  ["M-Pesa (Daraja)", "MPESA_SHORTCODE", ok(mpesa.MPESA_SHORTCODE) ? "set" : "missing"],
  ["M-Pesa (Daraja)", "MPESA_PASSKEY", ok(mpesa.MPESA_PASSKEY) ? "set" : "missing"],
  ["M-Pesa (Daraja)", "MPESA_CALLBACK_URL", callback ? (callbackOk ? `set (${callback})` : "set but not a public HTTPS URL") : "missing"],
  ["M-Pesa (Daraja)", "MPESA_SHORTCODE_TYPE", (process.env.MPESA_SHORTCODE_TYPE ?? "paybill").toLowerCase() === "till" ? "till" : "paybill (default)"],
  ["M-Pesa (Daraja)", "MPESA_ENV", process.env.MPESA_ENV === "production" ? "production" : "sandbox (default)"],
];

console.log("\nBBVF payment configuration\n");
for (const [rail, name, state] of rows) {
  console.log(`  ${rail.padEnd(16)} ${name.padEnd(26)} ${state}`);
}

console.log(
  `\n  Card rail:   ${paystackReady ? "READY — /api/donations/intent will start a Paystack checkout (KES)" : stripeReady ? "READY — /api/donations/intent will start a Stripe Checkout" : "not connected"}`,
);
console.log(
  `  M-Pesa rail: ${mpesaReady ? "READY — /api/donations/intent will send an STK Push" : "not connected"}`,
);
console.log(
  "\n  The site reads these at runtime, so /donate and /donate/checkout change\n" +
    "  their wording without a code change. A rail is only credited after the\n" +
    "  provider's own server confirms the payment.\n",
);

process.exit(cardReady || mpesaReady ? 0 : 1);
