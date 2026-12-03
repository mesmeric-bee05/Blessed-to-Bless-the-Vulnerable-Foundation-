import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { ArrowUpRight } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata({
  title: "About BBVF",
  description:
    "Who BBVF is, how it works with vulnerable children, older persons, persons with disabilities and amputee veterans in Nairobi, and what it is still verifying before launch.",
  path: "/about",
});

// Values as published in BBVF's official website design brief (Nov 2026).
const values = [
  {
    title: "Compassion",
    body: "We respond to need with care and respect for the person in front of us, not to a photograph or a fundraising target.",
  },
  {
    title: "Dignity",
    body: "People are not case studies. Consent, privacy and the right to say no come before any photo, quote or story.",
  },
  {
    title: "Inclusion",
    body: "Age, ability and circumstance never decide who is welcome. Support is designed around the barrier a person actually faces.",
  },
  {
    title: "Integrity",
    body: "Every published figure has a source, a date and an owner. Where we do not have one, the page says so plainly.",
  },
  {
    title: "Collaboration",
    body: "We work with families, care homes, clinicians and partners who know the need best — and we follow up on what was agreed.",
  },
  {
    title: "Sustainability",
    body: "The aim is a child in class, a veteran back at work, an older person safe at home — outcomes that outlast the delivery.",
  },
];

const approach = [
  {
    step: "01",
    title: "Identify",
    body: "A family, care home, rehabilitation partner or county officer raises a specific need. We do not select people from a crowd.",
  },
  {
    step: "02",
    title: "Agree",
    body: "The need and the response are agreed with the people closest to it — the home's leadership, the family, the clinician.",
  },
  {
    step: "03",
    title: "Supply",
    body: "We buy or collect exactly what was agreed, record what was delivered, and keep the receipt trail for reconciliation.",
  },
  {
    step: "04",
    title: "Follow up",
    body: "We return. We ask whether the child stayed in school, the device fits, the older person is safer. Then we report.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the foundation"
        title="A Nairobi foundation built around four specific groups of people."
        intro={
          <p>
            Blessed to Bless the Vulnerable Foundation (BBVF) is a Public
            Benefit Organization registered in Nairobi, Kenya and regulated by
            PBORA. We support vulnerable children, older persons, persons with
            disabilities and amputee veterans — not as a broad gesture, but
            through named, agreed needs.
          </p>
        }
        meta={<span>Last reviewed 27 November 2026</span>}
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow text-clay">Mission & vision</p>
              <h2 className="display-sm mt-4 text-ink">
                Restore dignity. Create opportunity. Stay accountable.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                The mission and vision below are quoted from BBVF&rsquo;s
                Constitution, adopted in July 2026. The values are as supplied in
                BBVF&rsquo;s design brief, and each one changes a real decision.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/65">
                    Mission
                  </h3>
                  <p className="mt-3 font-display text-[1.45rem] leading-[1.4] text-ink/90">
                    To improve the quality of life and well-being of children,
                    older persons and persons with disabilities through
                    empowerment, advocacy, capacity building and sustainable
                    support.
                  </p>
                </div>
                <div className="rule" />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/65">
                    Vision
                  </h3>
                  <p className="mt-3 font-display text-[1.35rem] leading-[1.45] text-ink/85">
                    A Kenya where children, older persons and persons with
                    disabilities live with dignity, are fully included in society
                    and have the opportunity to thrive.
                  </p>
                </div>
                <div className="rule" />
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink/65">
                    Where we work
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">
                    Registered office in Nairobi, with documented outreach along
                    the Eastern Bypass corridor and at Spirit of Mercy
                    Children&rsquo;s Home in Kamae, Kahawa West, and a 2027
                    back-to-school drive aiming to reach 200 vulnerable children
                    across Nairobi and Murang&rsquo;a counties.{" "}
                    <Link href="/where-we-work" className="text-clay underline underline-offset-4">
                      See service areas
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-bone/60">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Four steps, repeated honestly."
              description="The method is intentionally unglamorous. It is also what makes a small organisation trustworthy."
            />
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item, index) => (
              <Reveal
                key={item.step}
                delay={index * 80}
                as="li"
                className="flex h-full flex-col rounded-[var(--radius-card)] border border-ink/10 bg-paper p-6"
              >
                <span className="font-display text-sm text-clay">{item.step}</span>
                <h3 className="mt-4 font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-ink/10">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-clay">What the Constitution commits us to</p>
              <h2 className="display-sm mt-4 text-ink">
                Seven areas of work, not one broad promise.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                These are the areas of work set out in BBVF&rsquo;s Constitution.
                They explain why the foundation does more than deliver supplies:
                it also advocates, trains, collects evidence and works through
                partners.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-ink/60">
                Sheep rearing is one of the Foundation&rsquo;s own income-generating
                activities under the socioeconomic empowerment commitment —
                income that is ploughed back into public benefit work.
              </p>
            </Reveal>

            <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {[
                {
                  title: "Socioeconomic empowerment",
                  body: "Sustainable livelihoods and income-generating activities that move people and the Foundation toward self-reliance.",
                },
                {
                  title: "Advocacy and awareness",
                  body: "Inclusive policy work and public education, including representations to Parliament and government bodies.",
                },
                {
                  title: "Capacity building",
                  body: "Training, civic education and hands-on experience in sustainable development.",
                },
                {
                  title: "Health, education and social protection",
                  body: "Better access to the services that decide whether a child stays in school or an older person stays safe.",
                },
                {
                  title: "Resource mobilisation",
                  body: "Raising and disbursing money and goods, and strengthening the institutions that serve vulnerable people.",
                },
                {
                  title: "Data and evidence",
                  body: "Collecting and using data honestly, so programming and advocacy rest on what is actually happening.",
                },
                {
                  title: "Partnerships and consultancy",
                  body: "Working with like-minded organisations, government and experts rather than duplicating what already exists.",
                },
              ].map((area, index) => (
                <Reveal key={area.title} delay={index * 60} as="li">
                  <div className="border-t border-ink/15 pt-4">
                    <span className="font-display text-xs text-clay">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-lg leading-tight text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                      {area.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-bone/60">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow text-clay">What we hold to</p>
              <h2 className="display-sm mt-4 text-ink">Values with teeth.</h2>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Compassion, dignity, inclusion, integrity, collaboration and
                sustainability. Each one changes a decision we make about content,
                money or people.
              </p>
            </Reveal>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={index * 70}>
                  <div className="border-t border-ink/15 pt-4">
                    <h3 className="font-display text-xl text-ink">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                      {value.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-ink/10 bg-ink text-bone">
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="eyebrow text-ochre">Accountability</p>
              <h2 className="display-sm mt-4 max-w-2xl text-bone">
                See who is responsible, and what is still being verified.
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/about/governance"
                className="flex items-center justify-between rounded-full bg-ochre px-5 py-3.5 text-sm font-semibold text-ink"
              >
                Governance & registration
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about/leadership"
                className="flex items-center justify-between rounded-full border border-bone/25 px-5 py-3.5 text-sm font-semibold text-bone hover:bg-bone/[0.06]"
              >
                Leadership
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-3xl">
          <p className="eyebrow text-clay">Contact</p>
          <h2 className="display-sm mt-4 text-ink">Speak to a person.</h2>
          <p className="mt-5 text-sm leading-relaxed text-ink/65">
            Write to BBVF at {site.contact.email}, or use the contact form, which
            gives you a reference for your message. The registered office is in
            Nairobi and correspondence can be posted to {site.postalAddress}. A
            public telephone number will be published once BBVF supplies one.
          </p>
          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone hover:bg-ink-3"
          >
            Use the contact form
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
