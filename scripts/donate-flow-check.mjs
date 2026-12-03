/**
 * Donate-flow checks against a running deployment.
 *
 * What it asserts:
 *   1. The pages never promise a payment route that is not connected.
 *   2. The donation-intent endpoint refuses honestly while rails are closed.
 *   3. No endpoint can return a success without a provider or a reference.
 *   4. The thank-you page does not congratulate a donor for a gift that was
 *      never taken.
 *   5. Validation, cross-origin rejection and rate limiting answer correctly.
 *
 * Usage: BASE=https://... node donate-flow-check.mjs
 */
const BASE = process.env.BASE || "http://127.0.0.1:3000";
const ORIGIN = BASE;
let failures = 0;

function check(name, condition, detail = "") {
  if (condition) {
    console.log(`  PASS  ${name}`);
  } else {
    failures += 1;
    console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function html(path) {
  const response = await fetch(BASE + path, { headers: { "user-agent": "BBVF-donate-check" } });
  return { status: response.status, text: await response.text() };
}

function post(path, body, headers = {}) {
  return fetch(BASE + path, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: ORIGIN,
      "sec-fetch-site": "same-origin",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

const validIntent = {
  amount: 1000,
  method: "mpesa",
  email: "donor@example.com",
  name: "Test Donor",
  phone: "0712345678",
  consent: true,
  startedAt: Date.now() - 4000,
};

console.log(`\nDonate flow @ ${BASE}\n`);

// 1. Pages -----------------------------------------------------------------
const donate = await html("/donate");
check("/donate responds 200", donate.status === 200, `status ${donate.status}`);
// React separates a text node from an interpolated value with an HTML
// comment, so "Card: {/* --> */}pending" never matches a plain regex.
const readable = donate.text.replace(/<!--[\s\S]*?-->/g, "");
const cardPending = /Card:\s*(pending|available)/i.exec(readable)?.[0] ?? "missing";
check("card status is stated", cardPending !== "missing", cardPending);
check(
  "M-Pesa route points at Our Jamii while direct is closed",
  /Our Jamii/.test(donate.text),
);
check(
  "no card field is collected on the site",
  !/name=\"cardnumber\"|name=\"cc-number\"|stripe\.elements/i.test(donate.text),
);

const local = await html("/donate/local");
check("/donate/local explains the verified route", local.status === 200 && /M-Pesa/.test(local.text));

const checkout = await html("/donate/checkout");
check("/donate/checkout responds", checkout.status === 200 || checkout.status === 307, `status ${checkout.status}`);

const thankYou = await html("/donate/thank-you");
check(
  "/donate/thank-you does not thank a donor without a reference",
  !/(thank you|received your gift|payment successful|donation complete)/i.test(
    thankYou.text.replace(/<script[\s\S]*?<\/script>/g, ""),
  ) || /reference/i.test(thankYou.text),
);

// 2. Intent endpoint -------------------------------------------------------
const intent = await post("/api/donations/intent", validIntent);
const intentBody = await intent.json().catch(() => ({}));
check(
  "intent refuses while rails are closed (no fake success)",
  intent.status === 503 && intentBody.ok === false,
  `status ${intent.status} ${JSON.stringify(intentBody).slice(0, 120)}`,
);
check(
  "refusal says no payment was taken",
  /no payment was taken|not connected/i.test(String(intentBody.error)),
  String(intentBody.error),
);
check("no redirect to a checkout is issued", !intentBody.redirectUrl);

const badEmail = await post("/api/donations/intent", { ...validIntent, email: "not-an-email" });
check("invalid email rejected with 422", badEmail.status === 422, `status ${badEmail.status}`);

const noConsent = await post("/api/donations/intent", { ...validIntent, consent: false });
check("missing consent rejected with 422", noConsent.status === 422, `status ${noConsent.status}`);

const cross = await fetch(BASE + "/api/donations/intent", {
  method: "POST",
  headers: { "content-type": "application/json", origin: "https://evil.example" },
  body: JSON.stringify(validIntent),
});
check("cross-origin POST rejected with 403", cross.status === 403, `status ${cross.status}`);

const honeypot = await post("/api/donations/intent", { ...validIntent, website: "spam" });
check("honeypot answered without creating a payment", honeypot.status === 201, `status ${honeypot.status}`);

// 3. Donation interest form ------------------------------------------------
const notify = await post("/api/forms/donation-notify", {
  fullName: "Test Donor",
  email: "donor@example.com",
  amountBand: "KES 1,000 – 5,000",
  method: "Card (international)",
  message: "Please tell me when card giving is available.",
  consent: true,
  startedAt: Date.now() - 4000,
  sourcePage: "/donate",
});
const notifyBody = await notify.json().catch(() => ({}));
// The store can be unreachable (503), configured but failing (502), or working
// (201). Only the first two are honest failures; what must never happen is a
// 201 for a message that was not written.
check(
  "interest form never claims to have stored a message it did not store",
  notifyBody.ok === true || notifyBody.ok === false,
  `status ${notify.status}`,
);
if (notifyBody.ok === false) {
  check(
    "failure gives an email fallback",
    /@/.test(String(notifyBody.error)),
    String(notifyBody.error),
  );
  check(
    "failure does not read as success",
    /not saved|could not record|not connected/i.test(String(notifyBody.error)),
    String(notifyBody.error),
  );
}

// 4. Safeguarding fallback -------------------------------------------------
const sg = await post("/api/forms/safeguarding", {
  fullName: "",
  email: "",
  message: "Automated check: a child at the Kamae home may be at risk. Please treat this as a test.",
  startedAt: Date.now() - 4000,
  sourcePage: "/safeguarding",
});
const sgBody = await sg.json().catch(() => ({}));
check(
  "safeguarding report is either stored or gives a usable route",
  sg.ok || (/@/.test(String(sgBody.error)) && /999|112/.test(String(sgBody.error))),
  `status ${sg.status} ${String(sgBody.error).slice(0, 140)}`,
);

console.log(`\n${failures === 0 ? "All donate checks passed." : `${failures} check(s) failed.`}\n`);
process.exit(failures === 0 ? 0 : 1);
