import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { Photo } from "@/components/ui/Photo";
import { boardMembers, boardRules } from "@/content/governance";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Shield, ArrowUpRight } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Leadership & board",
  description:
    "BBVF's Executive Director and founding board, published from the Foundation's Constitution, with the governance rules that hold them to account.",
  path: "/about/leadership",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Leadership", path: "/about/leadership" },
];

const roles = [
  {
    title: "Board of directors",
    body: "Strategy, fiduciary oversight and legal accountability. The board's composition, term limits and conflict-of-interest rules are set out in the Constitution.",
  },
  {
    title: "Executive Director",
    body: "Heads day-to-day management, serves as Secretary to the board and sits on it ex officio without a vote. Holds the delivery relationship with partner homes.",
  },
  {
    title: "Finance & audit",
    body: "Approves spending and reconciles received and disbursed funds before any figure appears on this site. An external auditor is appointed by the General Meeting.",
  },
  {
    title: "Safeguarding",
    body: "Owns the child and vulnerable-adult safeguarding rules, reviews every consent record, and receives concerns raised through the public reporting route.",
  },
  {
    title: "Privacy lead",
    body: "Accountable for ODPC registration, data-protection requests, retention schedules and the breach workflow.",
  },
  {
    title: "Programme owners",
    body: "A named owner for each of the four programme areas, responsible for delivery records and follow-up visits.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Leadership & board"
        title="The people accountable, named."
        intro={
          <p>
            BBVF&rsquo;s leadership and founding board are published from its own
            Constitution, adopted in July 2026. Directors serve without pay, sit
            for renewable three-year terms, and must declare any personal interest
            before a decision that touches it.
          </p>
        }
        meta={
          <>
            <span>Executive Director: Mr. Sam Cuma</span>
            <span>Five founding directors</span>
            <span>Source: Organization Profile</span>
          </>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <figure className="overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-ink">
                <Photo
                  src="/photos/bbvf-sam-cuma.jpg"
                  alt="Portrait photograph of Mr. Sam Cuma, Executive Director of Blessed to Bless the Vulnerable Foundation."
                  width={877}
                  height={877}
                  priority
                  sizes="(max-width: 1023px) 92vw, 36vw"
                  className="aspect-square w-full object-cover"
                />
                <figcaption className="p-5">
                  <p className="font-display text-xl text-bone">Mr. Sam Cuma</p>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.14em] text-ochre">
                    Executive Director
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={100}>
              <p className="eyebrow text-clay">Executive Director</p>
              <h2 className="display-sm mt-4 text-ink">
                Management sits with one named person.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Mr. Sam Cuma leads the Foundation&rsquo;s management and is the
                public point of accountability for what it delivers. Under the
                Constitution he is appointed by the Board, serves as its Secretary
                and sits on it ex officio without a vote — management and
                governance are kept separate on purpose.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                No member of management may also be a voting Board member, and no
                Board member may hold a salaried staff position, the Executive
                Director excepted. That separation is what stops one person from
                approving a payment, publishing a claim and reviewing their own
                consent record.
              </p>

              <div className="mt-7">
                <PendingNote title="What is still being prepared">
                  A fuller biography, and photographs and short profiles for each
                  director, follow only when the individuals supply them. Nothing
                  on this page is invented to fill a gap, and nobody is named
                  without their agreement.
                </PendingNote>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-bone/60">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-clay">Founding board</p>
            <h2 className="display-sm mt-4 max-w-3xl text-ink">
              The directors who subscribed and adopted the Constitution.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/70">
              These five directors are recorded in the Foundation&rsquo;s
              Constitution, adopted in July 2026. The Chairperson holds a casting
              vote where a decision is tied.
            </p>
          </Reveal>

          <div className="mt-9 overflow-hidden rounded-2xl border border-ink/10 bg-paper">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Founding board members of Blessed to Bless the Vulnerable
                Foundation
              </caption>
              <thead>
                <tr className="border-b border-ink/10 bg-bone/50">
                  <th
                    scope="col"
                    className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/65"
                  >
                    Director
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/65"
                  >
                    Role
                  </th>
                </tr>
              </thead>
              <tbody>
                {boardMembers.map((member) => (
                  <tr
                    key={member.name}
                    className="border-b border-ink/[0.07] last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 align-top text-sm font-semibold text-ink"
                    >
                      {member.name}
                    </th>
                    <td className="px-5 py-4 align-top text-sm text-ink/70">
                      {member.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/65">
                Rules the board works under
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink/70">
                {boardRules.map((rule) => (
                  <li key={rule} className="flex gap-2.5">
                    <span
                      className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-clay"
                      aria-hidden="true"
                    />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/65">
                Accountability roles
              </h3>
              <div className="mt-4 grid gap-3">
                {roles.map((role) => (
                  <details
                    key={role.title}
                    className="rounded-xl border border-ink/10 bg-paper px-4 py-3"
                  >
                    <summary className="cursor-pointer text-sm font-semibold text-ink">
                      {role.title}
                    </summary>
                    <p className="mt-2 text-xs leading-relaxed text-ink/70">
                      {role.body}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <Reveal>
            <div className="mt-10 rounded-2xl border border-ochre/30 bg-ochre/[0.07] p-6">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <h3 className="font-display text-xl text-ink">
                    Raising a concern about a director
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">
                    Concerns about the conduct of a director or member of staff can
                    be raised through the safeguarding route, which is logged
                    separately and reaches a reviewer who is not the subject of the
                    concern. Do not send identity documents through the form.
                  </p>
                  <Link
                    href="/safeguarding"
                    className="group mt-4 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm font-semibold text-ink hover:border-clay hover:text-clay"
                  >
                    Report a concern
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
