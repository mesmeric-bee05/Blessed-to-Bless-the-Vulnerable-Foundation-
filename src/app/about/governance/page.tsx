import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { governance, legalFacts } from "@/content/governance";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArrowUpRight, Check } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Governance & registration",
  description:
    "BBVF's governance commitments, registration status under Kenya's Public Benefit Organizations framework, ODPC registration progress and published documents.",
  path: "/about/governance",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Governance", path: "/about/governance" },
];

export default function GovernancePage() {
  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Governance & registration"
        title="Accountability stated plainly — including what is not yet confirmed."
        intro={<p>{governance.statement}</p>}
        meta={<span>Last reviewed 27 November 2026</span>}
      />

      <div className="wrap mt-10">
        <div className="grid gap-8 rounded-[var(--radius-card)] border border-ink/10 bg-paper p-6 md:grid-cols-[0.9fr_1.1fr] md:p-8 lg:gap-12">
          <div>
            <p className="eyebrow text-clay">Confirmed record</p>
            <h2 className="display-sm mt-3 text-ink">Who BBVF is, legally.</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              These details come from BBVF&rsquo;s Organization Profile, which was
              prepared from the Constitution adopted in July 2026. They are
              published as the organisation states them; the certificate number
              itself is still withheld until a copy is supplied.
            </p>
            <Link
              href="/about/leadership"
              className="group mt-6 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm font-semibold text-ink hover:border-clay hover:text-clay"
            >
              The board and Executive Director
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {legalFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-3 sm:grid-cols-[0.75fr_1.25fr] sm:gap-5"
              >
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink/65">
                  {fact.label}
                </dt>
                <dd className="text-sm leading-relaxed text-ink/80">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-clay">Commitments</p>
              <h2 className="display-sm mt-4 text-ink">Five rules we can be held to.</h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                These commitments describe how BBVF intends to operate as it
                formalises its governance. They are published so that partners and
                donors can ask whether they are being kept.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-6">
                {governance.commitments.map((item) => (
                  <li key={item.title} className="flex gap-4 border-t border-ink/10 pt-5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-bone/60">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-clay">Status register</p>
            <h2 className="display-sm mt-4 max-w-3xl text-ink">
              The diligence questions, with the current answer.
            </h2>
          </Reveal>

          <div className="mt-9 overflow-hidden rounded-2xl border border-ink/10 bg-paper">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                BBVF governance and registration status register
              </caption>
              <thead>
                <tr className="border-b border-ink/10 bg-bone/50">
                  <th scope="col" className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/65">
                    Item
                  </th>
                  <th scope="col" className="hidden px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/65 sm:table-cell">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/65">
                    Detail
                  </th>
                </tr>
              </thead>
              <tbody>
                {governance.register.map((row) => (
                  <tr key={row.item} className="border-b border-ink/[0.07] last:border-0">
                    <th scope="row" className="px-5 py-5 align-top text-sm font-semibold text-ink">
                      {row.item}
                      <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-clay sm:hidden">
                        {row.status}
                      </span>
                    </th>
                    <td className="hidden px-5 py-5 align-top sm:table-cell">
                      <span className="inline-flex whitespace-nowrap rounded-full border border-ink/15 px-2.5 py-1 text-[0.62rem] font-medium text-ink/70">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-5 align-top text-sm leading-relaxed text-ink/70">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <PendingNote title="Why the certificate number is still withheld">
              The legal status above is confirmed; the certificate number is not
              yet published, because no copy of the certificate has been supplied
              for checking. A number typed from memory is exactly what an
              impersonation site needs, so it waits for the document.
            </PendingNote>
            <PendingNote title="Why some profiles are still thin">
              The founding board is named because the Constitution names it. Full
              biographies, individual photographs and the safeguarding and finance
              leads&rsquo; names follow only when each person supplies them and agrees
              to be published.
            </PendingNote>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-clay">Documents</p>
              <h2 className="display-sm mt-4 text-ink">Published in full.</h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Every document below is readable in full on this site, without
                asking for a copy. Each page states its own review status: a
                document published for transparency says so plainly rather than
                presenting itself as legally reviewed.
              </p>
              <Link
                href="/transparency"
                className="group mt-7 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm font-semibold text-ink hover:border-clay hover:text-clay"
              >
                Transparency hub
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {governance.documents.map((doc) => (
                  <li key={doc.href}>
                    <Link
                      href={doc.href}
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-ink">
                          {doc.title}
                        </span>
                        <span className="mt-0.5 block text-[0.68rem] text-ink/65">
                          {doc.note}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
