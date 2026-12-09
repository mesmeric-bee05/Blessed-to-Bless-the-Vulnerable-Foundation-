import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { paymentRails } from "@/lib/payments";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { ArrowUpRight, ExternalLink, Shield } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Giving routes and their status",
  description:
    "Every way to give to BBVF, which routes can take money today, and exactly what remains before each pending route opens.",
  path: "/donate/status",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Donate", path: "/donate" },
  { name: "Giving status", path: "/donate/status" },
];

/**
 * Read per request: the two rails this site operates itself report their real
 * configuration state, so this page cannot claim a route is open when the
 * account behind it is missing — or keep calling a live route pending.
 */
export const dynamic = "force-dynamic";

export default function GivingStatusPage() {
  const rails = paymentRails();
  // Name the rail that would take a gift: the configured one, or Paystack, the
  // rail BBVF is expected to open, when none is configured yet.
  const cardName = rails.cardProvider === "stripe" ? "Stripe" : "Paystack";

  const routes = [
    {
      name: "M-Pesa via Our Jamii",
      status: "Live",
      live: true,
      who: "Our Jamii (third party)",
      donor: "Opens BBVF's public profile, chooses a campaign, approves the prompt on their phone.",
      pending: "Nothing. The receipt is issued by Our Jamii.",
      href: site.externalProfile.href,
      external: true,
    },
    {
      name: "Direct M-Pesa (Paybill or Till)",
      status: rails.mpesa ? "Live" : "Pending",
      live: rails.mpesa,
      who: "BBVF, through Safaricom Daraja",
      donor: "Enters an amount and number on this site; the prompt arrives on their phone and the PIN is typed there.",
      pending: rails.mpesa
        ? "Nothing. Credited only after Safaricom's own query confirms the payment."
        : "A Paybill or Till number in BBVF's name, plus Daraja consumer key, secret and passkey.",
      href: "/donate/local",
      external: false,
    },
    {
      name: "Card (Visa / Mastercard)",
      status: rails.card ? "Live" : "Pending",
      live: rails.card,
      who: cardName,
      donor: rails.card
        ? `Enters card details on ${cardName}'s hosted page; BBVF never receives them.`
        : `Would enter card details on ${cardName}'s hosted page; BBVF never receives them.`,
      pending: rails.card
        ? `Nothing. Credited only from a signature-verified ${cardName} confirmation.`
        : "A verified provider account that can settle to BBVF's bank, with its secret key and webhook secret. Paystack is the expected rail for a Kenyan entity.",
      href: "/donate/checkout?method=card",
      external: false,
    },
    {
      name: "Bank transfer",
      status: "Pending",
      live: false,
      who: "BBVF's bank",
      donor: "Would transfer to BBVF's published account and tell us, so the gift can be matched.",
      pending:
        "Account name, number, bank, branch and a confirmation letter from the bank. Details are not published until that confirmation is held.",
      href: "/donate/international",
      external: false,
    },
    {
      name: "PayPal",
      status: "Pending",
      live: false,
      who: "PayPal",
      donor: "Would pay from a PayPal balance or linked card on PayPal's own page.",
      pending:
        "A verified PayPal business account in BBVF's name, able to receive into a Kenyan bank, plus its API credentials.",
      href: "/donate/international",
      external: false,
    },
  ];

  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Giving status"
        title="What can take your money today, and what cannot."
        intro={
          <p>
            A giving route is only marked live here once a real payment has been
            made through it and reconciled. Everything else is called pending, and
            says what is missing. This page is the single place to check before you
            give by an unfamiliar route.
          </p>
        }
        meta={
          <>
            <span>Live routes: {routes.filter((route) => route.live).length} of {routes.length}</span>
            <span>Status read from the server on each visit</span>
            <span>Reviewed 9 December 2026</span>
          </>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="space-y-4">
            {routes.map((route, index) => (
              <Reveal key={route.name} delay={index * 60}>
                <div className="rounded-[var(--radius-card)] border border-ink/10 bg-paper p-5 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl text-ink md:text-2xl">
                        {route.name}
                      </h2>
                      <p className="mt-1 text-xs text-ink/60">
                        Processed by {route.who}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] ${
                        route.live
                          ? "border-sage/40 bg-sage/[0.10] text-ink/75"
                          : "border-ochre/50 bg-ochre/[0.12] text-ink/70"
                      }`}
                    >
                      {route.status}
                    </span>
                  </div>

                  <dl className="mt-5 grid gap-4 border-t border-ink/10 pt-4 md:grid-cols-2">
                    <div>
                      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/55">
                        What the donor does
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">
                        {route.donor}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/55">
                        {route.live ? "What happens next" : "What is still missing"}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">
                        {route.pending}
                      </dd>
                    </div>
                  </dl>

                  {route.external ? (
                    <a
                      href={route.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-clay underline underline-offset-4"
                    >
                      Open the published route
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={route.href}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-clay underline underline-offset-4"
                    >
                      {route.live ? "Give through this route" : "Read how this route will work"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <PendingNote title="How a route becomes live">
              The provider account must exist in BBVF&rsquo;s name, the
              configuration must pass its checks, a small real payment must
              complete, the refund must be recorded, and the gift must appear in
              the admin ledger. Only then does the wording change here.
            </PendingNote>
            <PendingNote title="What we never ask for">
              <span className="flex gap-2">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                <span>
                  Never your M-Pesa PIN, card number, password or ID documents —
                  not by email, phone, WhatsApp or social media. If a message asks
                  for any of these, stop and report it through the{" "}
                  <Link href="/contact" className="text-clay underline underline-offset-2">
                    contact form
                  </Link>
                  .
                </span>
              </span>
            </PendingNote>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink/65">
            Prefer to give supplies?{" "}
            <Link href="/get-involved" className="text-clay underline underline-offset-2">
              See the in-kind route
            </Link>
            . Institutional funders can{" "}
            <Link href="/investors" className="text-clay underline underline-offset-2">
              request the due-diligence pack
            </Link>
            . Read the{" "}
            <Link href="/policies/donations" className="text-clay underline underline-offset-2">
              donation terms
            </Link>{" "}
            and{" "}
            <Link href="/policies/privacy" className="text-clay underline underline-offset-2">
              privacy notice
            </Link>
            .
          </p>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
