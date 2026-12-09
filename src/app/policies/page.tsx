import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { getPublicPolicies } from "@/lib/cms-content";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate } from "@/lib/format";
import { ArrowUpRight } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "Policies",
  description:
    "BBVF's privacy notice, cookie notice, terms of use, accessibility statement, donation terms, media consent policy and data retention schedule.",
  path: "/policies",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Policies", path: "/policies" },
];

export const revalidate = 300;

export default async function PoliciesPage() {
  const policies = await getPublicPolicies();

  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Policies"
        title="The rules, including the ones we impose on ourselves."
        intro={
          <p>
            These documents describe how this website and the organisation behind
            it handle data, money, media and access. Each page states its review
            status, so a document published for transparency says so plainly
            instead of presenting itself as a legally reviewed instrument.
          </p>
        }
        meta={[
          <span key="count">{policies.length} documents</span>,
          <span key="review">Published 2 December 2026</span>,
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {policies.map((policy, index) => (
              <Reveal key={policy.slug} delay={index * 50}>
                <Link
                  href={`/policies/${policy.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-paper p-6 transition-shadow hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl leading-tight text-ink">
                      {policy.title}
                    </h2>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                    {policy.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3 text-[0.62rem] text-ink/65">
                    <span>Updated {formatDate(policy.updated)}</span>
                    <span
                      className={
                        policy.status === "published" || policy.adoption
                          ? "text-sage"
                          : "text-clay"
                      }
                    >
                      {policy.adoption
                        ? "Adopted by the board"
                        : policy.status === "published"
                          ? "Published"
                          : "Draft"}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8">
              <PendingNote title="Published, with one caveat">
                Every document listed here is linked from the site in full and
                states its own status. Six describe practices this application
                actually implements, but have not yet been reviewed by Kenyan
                counsel. The safeguarding and child protection policies were
                published in full on 9 December 2026 for consultation; BBVF&rsquo;s
                board has not yet recorded formal adoption. Each page says so at
                the top. When counsel or the board returns comments, the text and
                the dates on this page are updated.
              </PendingNote>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
