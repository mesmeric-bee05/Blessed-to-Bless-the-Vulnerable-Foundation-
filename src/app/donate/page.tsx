import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PendingNote } from "@/components/ui/PendingNote";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { paymentRails } from "@/lib/payments";
import {
  ArrowUpRight,
  ExternalLink,
  Heart,
  Lock,
  Shield,
} from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Donate",
  description:
    "Give to BBVF through the published M-Pesa route today, register interest in card, bank or recurring giving, or make an institutional inquiry. No card data is collected on this site.",
  path: "/donate",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Donate", path: "/donate" },
];

/**
 * Rendered per request, not prerendered: the availability of each payment rail
 * is read from the server environment at runtime, so the page cannot promise a
 * route that is not connected — or keep calling a live route "pending" — until
 * the build is redeployed.
 */
export const dynamic = "force-dynamic";

export default function DonatePage() {
  const rails = paymentRails();
  // Paystack is the expected card rail, so the pending wording names it. Stripe
  // is only named when it is the rail actually configured.
  const cardName = rails.cardProvider === "stripe" ? "Stripe" : "Paystack";

  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Give"
        title="Give with certainty about where it goes."
        intro={
          <p>
            BBVF publishes the campaign, the target and the amount displayed as
            received. Giving starts by choosing which of the four campaigns you
            want to support, so read the steps below before you press anything.
            Card, bank, PayPal and recurring giving follow only once each can be
            reconciled, and every one of them stays labelled pending until then.
          </p>
        }
        meta={
          <>
            <span>M-Pesa: {rails.mpesa ? "direct, live" : "via Our Jamii"}</span>
            <span>Card: {rails.card ? "available" : "pending"}</span>
            <span>Bank &amp; PayPal: pending</span>
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={site.externalProfile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay px-6 py-3.5 text-sm font-semibold text-paper hover:bg-clay-dark"
          >
            Give via Our Jamii (M-Pesa)
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            href="#notify"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink/40"
          >
            Notify me about other rails
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 max-w-2xl rounded-2xl border border-ink/15 bg-paper/80 p-5">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
            What happens after you press the button
          </p>
          <ol className="mt-3 space-y-2.5">
            {[
              "Our Jamii opens in a new tab, on BBVF's public profile. It is a separate website.",
              "Open “Campaigns” on that page and choose the appeal you want — there are four, and the page may open on one of them by default.",
              "Enter the amount there and approve the M-Pesa prompt on your own phone. The PIN is typed on the phone, never on a website.",
              "Keep the confirmation SMS and the receipt from Our Jamii. This page stays open so you can come straight back.",
            ].map((line, index) => (
              <li key={line} className="flex gap-3 text-xs leading-relaxed text-ink/75">
                <span className="mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-clay/40 font-display text-[0.62rem] text-clay">
                  {index + 1}
                </span>
                {line}
              </li>
            ))}
          </ol>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-3">
            <Reveal>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-sage/40 bg-paper p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <Heart className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-sage/40 bg-sage/[0.10] px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-ink/70">
                    Available
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl text-ink">
                  M-Pesa via Our Jamii
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  Choose a campaign on BBVF&rsquo;s public profile and give by
                  M-Pesa. The platform issues the receipt. It opens in a new tab
                  on a separate website.{" "}
                  {rails.mpesa
                    ? "You can also give directly below, with the prompt sent to your phone from BBVF's own M-Pesa number."
                    : "BBVF's own M-Pesa number is not connected to this site yet, so Our Jamii is the route to use today."}
                </p>
                <a
                  href={site.externalProfile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center justify-between gap-3 rounded-full bg-clay px-5 text-sm font-semibold text-paper hover:bg-clay-dark"
                >
                  Continue to Our Jamii
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-ochre/40 bg-paper p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ochre/15 text-clay">
                    <Lock className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-ink/70 ${
                      rails.card
                        ? "border-sage/40 bg-sage/[0.10]"
                        : "border-ochre/50 bg-ochre/[0.12]"
                    }`}
                  >
                    {rails.card ? "Available" : "Pending"}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl text-ink">
                  Card, bank & PayPal
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {rails.card
                    ? `Give by card through ${cardName}'s hosted checkout. Your card details are entered on ${cardName}, never on a BBVF server, and the gift is credited only after ${cardName}'s signed confirmation.`
                    : "Each route below needs a verified account, settlement currency, refunds and reconciliation before it can take money. None is live yet — register interest and we will tell you when it is tested."}
                </p>
                <ul className="mt-4 flex-1 space-y-2 border-t border-ink/10 pt-4">
                  {[
                    {
                      label: "Card",
                      detail: `${cardName} hosted checkout — card details never reach BBVF`,
                      live: rails.card,
                    },
                    {
                      label: "Bank transfer",
                      detail: "Account details published only after verification",
                      live: false,
                    },
                    {
                      label: "PayPal",
                      detail: "Requires a verified BBVF business account",
                      live: false,
                    },
                  ].map((rail) => (
                    <li
                      key={rail.label}
                      className="flex items-start justify-between gap-3 text-xs leading-relaxed text-ink/70"
                    >
                      <span>
                        <span className="font-semibold text-ink">
                          {rail.label}
                        </span>
                        <span className="block text-ink/60">{rail.detail}</span>
                      </span>
                      <span className="shrink-0 rounded-full border border-ink/15 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-ink/60">
                        {rail.live ? "Live" : "Pending"}
                      </span>
                    </li>
                  ))}
                </ul>
                {rails.card ? (
                  <Link
                    href="/donate/checkout?method=card"
                    className="mt-5 inline-flex items-center justify-between rounded-full bg-clay px-5 py-3 text-xs font-semibold text-paper hover:bg-clay-dark"
                  >
                    Give by card
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href="#notify"
                    className="mt-5 inline-flex items-center justify-between rounded-full border border-ink/20 px-5 py-3 text-xs font-semibold text-ink hover:border-ink/40"
                  >
                    Register interest
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-ink/12 bg-ink p-6 text-bone">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-bone/10 text-ochre">
                    <Shield className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-bone/25 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-bone/70">
                    Open
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl">Institutional giving</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/70">
                  Foundations, companies and major donors can request a scoped
                  budget and a due-diligence conversation.
                </p>
                <Link
                  href="/donate/international"
                  className="mt-5 inline-flex items-center justify-between rounded-full bg-ochre px-5 py-3 text-xs font-semibold text-ink"
                >
                  Institutional inquiry
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <PendingNote title="What we will not do">
                We will not display a paybill or bank account until BBVF has
                verified that it belongs to the organisation. We will not describe
                a payment as successful because a browser redirected to a thank-you
                page. We will not claim tax-deductibility in any jurisdiction.
              </PendingNote>
              <PendingNote title="Your safety">
                {site.contact.whatsappPolicy} If someone contacts you claiming to
                represent BBVF and asks for these, stop and report it through the
                contact form.
              </PendingNote>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-bone/60">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-clay">How your gift is handled</p>
              <h2 className="display-sm mt-4 text-ink">
                A short chain of custody, stated plainly.
              </h2>
              <ol className="mt-6 space-y-5">
                {[
                  {
                    t: "You choose a campaign",
                    d: "The campaign page states the target, the reported received amount and the date of that snapshot.",
                  },
                  {
                    t: "You give through a published route",
                    d: "Today that is Our Jamii. When BBVF's own rails go live, the provider will be named before you confirm.",
                  },
                  {
                    t: "The provider confirms the payment",
                    d: "Payments are credited only on a verified provider confirmation — never on a browser redirect.",
                  },
                  {
                    t: "BBVF reconciles and reports",
                    d: "Received, pending and disbursed balances will be published only when finance can reconcile them.",
                  },
                ].map((step, index) => (
                  <li key={step.t} className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-clay/30 font-display text-[0.7rem] text-clay">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{step.t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/70">
                        {step.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={100}>
              <div id="notify" className="scroll-mt-28 rounded-[var(--radius-card)] border border-ink/10 bg-ink p-6 text-bone md:p-9">
                <p className="eyebrow text-ochre">Stay informed</p>
                <h2 className="mt-3 font-display text-3xl leading-tight">
                  Tell us which giving route you need.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-bone/70">
                  This is not a donation and no payment details are collected. We
                  will contact you when the route you selected is live and tested.
                </p>
                <div className="mt-6">
                  <InquiryForm
                    kind="donation-notify"
                    tone="dark"
                    submitLabel="Register interest"
                    show={{ amountBand: true, method: true }}
                    messageLabel="Anything else? (optional)"
                    messagePlaceholder="For example: a recurring gift, a company match, or a specific campaign."
                    requiredMessage={false}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10">
        <div className="wrap">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] border border-ink/10 bg-paper p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl text-ink">
                Prefer to give supplies instead?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
                Mattresses, blankets, school supplies and mobility equipment are
                always needed. Tell us what you have before delivering anything to a
                partner home.
              </p>
            </div>
            <Link
              href="/get-involved"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone hover:bg-ink-3"
            >
              Give in kind
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink/65">
            <Link href="/donate/status" className="text-clay underline underline-offset-2">
              Each route&rsquo;s current status
            </Link>{" "}
            is published on its own page. Read the{" "}
            <Link href="/policies/donations" className="text-clay underline underline-offset-2">
              donation terms
            </Link>
            ,{" "}
            <Link href="/policies/privacy" className="text-clay underline underline-offset-2">
              privacy notice
            </Link>{" "}
            and{" "}
            <Link href="/policies/accessibility" className="text-clay underline underline-offset-2">
              accessibility statement
            </Link>
            . Institutional funders can{" "}
            <Link href="/investors" className="text-clay underline underline-offset-2">
              request the due-diligence pack
            </Link>
            .
          </p>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
