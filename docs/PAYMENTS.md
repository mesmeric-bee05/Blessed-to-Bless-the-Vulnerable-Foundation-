# Taking payments: Paystack (cards), Stripe (cards) and M-Pesa (Daraja)

The site can take money through three rails. All are built, tested against their
providers' contracts, and deliberately switched off until real credentials exist.
Two of them are card rails: **Paystack is preferred for a Kenyan entity**, and
Stripe is kept for an entity Stripe accepts directly. When both card keys exist,
Paystack wins; the stored donation currency follows the provider (KES for
Paystack, `CARD_CURRENCY` for Stripe).
Until the variables below are set, `/donate/checkout` says "not connected" and
`/api/donations/intent` refuses the request. The site never shows a success page
for a payment it cannot verify.

Nothing in this document requires a developer. Do the steps in order and keep
every secret in the hosting panel (Sites → Secrets), never in a file, email or
chat message.

---

## Paystack (cards) — the Kenyan rail

Paystack is a Stripe company that onboards Kenyan businesses, charges KES cards
and M-Pesa, and settles to a Kenyan bank. Give the **secret key** only.

1. Create or open the BBVF account at `dashboard.paystack.com`. Complete the
   business profile with the registered name, KRA PIN and settlement bank. Use
   test mode until Paystack has approved the business.
2. **Settings → API Keys & Webhooks**. Copy the **Secret Key**
   (`sk_test_…` or `sk_live_…`). The public key is not used by this site.
3. Set `PAYSTACK_SECRET_KEY` in hosting. Nothing else is needed: the webhook is
   signed with this same key (HMAC-SHA512 of the raw body).
4. **Settings → API Keys & Webhooks → Webhook URL**:
   `https://<your-domain>/api/webhooks/paystack`. The handler credits a donation
   only on `charge.success` with `status=success`, and only when the amount in
   minor units and the currency match the stored donation. A mismatch is parked
   as `under_review`, never credited.
5. Redeploy, then give KES 100 on `/donate/checkout` with Paystack's published
   test card (`4084 0840 8408 4081`, any future expiry, CVV `408`, PIN `0000`,
   OTP `123456`). Confirm the row in `donations` becomes `succeeded` and the
   event appears in `payment_events` with `provider=paystack`.
6. Refund the test gift in the Paystack dashboard and confirm the site records
   `refunded` and a row in `refunds`.

Card gifts on this rail are charged in KES, with a minimum of KES 100 and a
maximum of KES 500,000 per gift. `PAYSTACK_SECRET_KEY` in the wrong shape (for
example a `pk_…` public key) is treated as not configured, so the site keeps
saying "pending" rather than opening a checkout that cannot settle.

---

## Stripe (cards) — optional alternative rail

Test mode takes no real money and needs no company registration to start.

1. Create an account at `dashboard.stripe.com/register`. You can stay in test
   mode while the business details are being confirmed. If BBVF already has a
   Stripe account, ask for **test-mode** keys rather than creating a second one.
2. Make sure the dashboard toggle in the top right says **Test mode**.
3. Open **Developers → API keys**. Copy the **Secret key** — it starts with
   `sk_test_`. (The publishable key `pk_test_` is not needed by this site.)
4. Add it to the hosting environment as `STRIPE_SECRET_KEY`.
5. Create the webhook. **Developers → Webhooks → Add endpoint**:
   - Endpoint URL: `https://<your-domain>/api/webhooks/stripe` (on Vercel this is
     `https://blessed-to-bless-the-vulnerable-fou.vercel.app/api/webhooks/stripe`)
   - Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
     `charge.refunded`, `charge.refund.updated`
   - The handler credits a donation only when `payment_status` is `paid` and the
     paid amount matches the stored donation.
6. Copy the **Signing secret** (`whsec_…`) and add it as `STRIPE_WEBHOOK_SECRET`.
7. Redeploy so the new values are loaded, then donate KES 100 on
   `/donate/checkout` with the test card `4242 4242 4242 4242`, any future expiry,
   any three-digit CVC and any postcode.

What a correct result looks like: the browser lands on `/donate/thank-you`, a row
appears in `donations` with state `succeeded`, and an entry appears in
`payment_events`. If the webhook is wrong, the payment exists at Stripe but the
site does **not** credit it — that is intentional.

Going live later: repeat steps 3–6 with the toggle off (`sk_live_…`, a new
`whsec_…`), and complete Stripe's business verification. Kenya accepts card
payments through Stripe only where the entity and settlement bank are supported;
confirm this with Stripe before advertising card giving.

---

## M-Pesa (Daraja) — sandbox, then production

Daraja is Safaricom's developer portal. Sandbox uses fake money and a shared test
shortcode, so it is safe to practise on.

### Sandbox

1. Register at `developer.safaricom.co.ke` with an email you can access.
2. **My Apps → Add a new app**, choose *Lipa na M-Pesa Sandbox*. You receive a
   **Consumer Key** and **Consumer Secret**.
3. On the app page, note the **Passkey** shown for the sandbox shortcode
   `174379` (this is Safaricom's published test passkey).
4. Your callback must be a public HTTPS address — the site's own domain works:
   `https://<your-domain>/api/webhooks/mpesa`
5. Set these variables in hosting:
   - `MPESA_CONSUMER_KEY`
   - `MPESA_CONSUMER_SECRET`
   - `MPESA_SHORTCODE=174379`
   - `MPESA_PASSKEY`
   - `MPESA_CALLBACK_URL=https://<your-domain>/api/webhooks/mpesa`
   - `MPESA_ENV=sandbox`
   - `MPESA_SHORTCODE_TYPE=paybill` (use `till` for a Buy Goods number)
6. Redeploy, donate on `/donate/local`, and approve the STK Push prompt on the
   Safaricom test handset number `254708374149` (Safaricom's published sandbox
   MSISDN). The sandbox PIN is `1234`.

The site does not trust the callback alone: on every callback it calls Daraja's
query API for that CheckoutRequestID and only credits the donation when the
provider itself says the payment completed. Duplicate callbacks are ignored.

### Production

1. Apply for a **Paybill or Till number** in the business name, and complete
   Safaricom's KYC. This is the step that takes time — start it before you need
   it.
2. Create a **production app** on the portal and request *Lipa na M-Pesa Online*
   access. You receive production consumer key/secret and the passkey for your
   shortcode.
3. Set the production values, with `MPESA_ENV=production`,
   `MPESA_SHORTCODE=<your paybill or till>` and `MPESA_SHORTCODE_TYPE` matching
   the number type (`paybill` or `till`).
4. Do one real KES 10 donation end to end, then refund it from the M-Pesa portal
   and confirm the site records the refund.

### Things that go wrong

- **Callback never arrives.** Safaricom cannot reach `localhost`. The URL must be
  public HTTPS, with no port number and no query string.
- **"Bad Request — Invalid CallbackURL".** The URL is unreachable or too long.
- **STK prompt never appears.** The phone number must be in `2547XXXXXXXX` form
  and must be an active Safaricom line.
- **Payment succeeds but the site shows nothing.** Check the webhook secret/key
  variables and the `/admin/donations` view; the reconciliation is provider-
  verified, so a missing credit is safer than a false one.

---

## Where the variables go

- **This site (Freebuff Sites):** Sites → Secrets. Setting a secret requires an
  existing deployment; deploy once, add the keys, then deploy again so the
  Worker picks them up.
- **Vercel:** Project → Settings → Environment Variables. Add the same names for
  Production and Preview, then redeploy. Never put a secret in `.env.example`, a
  commit, an email or a chat message.

## Rules the code enforces

- Card data never touches BBVF servers; Paystack's or Stripe's hosted page
  collects it.
- M-Pesa is re-queried server to server before a donation is marked paid.
- Webhook signatures are checked with a timestamp tolerance, and the amount and
  currency are compared with the intent that was created.
- Every event is stored once by provider reference, so replays cannot double
  credit a campaign.
- Refunds are recorded and cannot exceed the original amount.
- With no credentials the rail returns 503 rather than pretending to work.

## Configuration checks (added 27 November 2026)

A rail is only treated as "open" when its variables are present **and** shaped
correctly. These checks exist because each of the mistakes below produces a
checkout that looks fine and can never settle:

- `STRIPE_SECRET_KEY` must start with `sk_test_`, `sk_live_`, `rk_test_` or
  `rk_live_`. A publishable key (`pk_…`) pasted into the secret slot is treated
  as "not configured", so nobody can reach a Stripe page that will always fail.
- `MPESA_CALLBACK_URL` must be a public `https://` address. A localhost or
  `127.0.0.1` callback is rejected at configuration time, because Safaricom
  cannot reach it.
- The M-Pesa account reference sent to Safaricom is now `BBVF` plus the unique
  tail of the donation reference (`BBVF1A2B3C4D`, 10 characters). Daraja
  truncates this field to 12 characters on a paybill; the previous form began
  with the date, so two gifts on the same day could produce the same statement
  line and neither could be traced back to a donor.
- The M-Pesa callback endpoint rejects bodies over 32 KB, and supports an
  optional Safaricom IP allowlist via `MPESA_ALLOWED_IPS` (comma-separated).
  Set it once Safaricom confirms the source addresses for the shortcode; the
  endpoint still refuses to credit anything without a successful server-side
  query, so the allowlist is depth, not the only defence.

### Checking a configuration without exposing it

```bash
npm run payments:check
```

It prints whether each variable is set, whether its shape is right, and which
rails are ready — never a secret value. It exits non-zero when no rail is ready,
so it can be used in a pre-launch checklist.

`/donate` and `/donate/checkout` read these variables on every request (the
donate page is server-rendered, not prerendered), so adding the keys changes the
wording from "Pending" to "Available" on the next request — no code change and
no rebuild.
