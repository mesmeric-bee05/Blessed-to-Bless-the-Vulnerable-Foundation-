import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/motion/Reveal";
import { PendingNote } from "@/components/ui/PendingNote";
import { fieldPhotos, serviceArt } from "@/content/service-art";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArrowUpRight } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs supplied by BBVF alongside licensed photography representing each humanitarian service. Identifiable beneficiaries are published only with recorded consent.",
  path: "/gallery",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
];

export default function GalleryPage() {
  return (
    <>
      <div className="wrap pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <PageHero
        eyebrow="Gallery"
        title="Real moments, honestly labelled."
        intro={
          <p>
            This page shows photographs supplied by BBVF from its own activity
            record, alongside licensed photography chosen to represent each focus
            area. Every image says which it is. A licensed photograph never claims
            to show a BBVF beneficiary, and no image is generated. Where an
            identifiable BBVF beneficiary appears, publication waits on a consent
            record and a named safeguarding review.
          </p>
        }
        meta={<span>BBVF and licensed photography</span>}
      />

      <section className="section">
        <div className="wrap">
          {/* Each photograph keeps its own orientation: a portrait frame is not
              cropped into a letterbox, so faces and equipment stay in view. */}
          <div className="grid gap-4 sm:grid-cols-2">
            {fieldPhotos.map((photo, index) => {
              const portrait = photo.height > photo.width;
              return (
                <Reveal
                  key={photo.id}
                  delay={index * 60}
                  className={portrait ? "" : "sm:col-span-2"}
                >
                  <figure className="group relative overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-ink">
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      priority={index < 2}
                      sizes={
                        portrait
                          ? "(max-width: 639px) 92vw, 46vw"
                          : "(max-width: 639px) 92vw, 74vw"
                      }
                      className={`w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.03] ${
                        portrait
                          ? "aspect-[4/5]"
                          : "aspect-[16/10] sm:aspect-[21/9]"
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,26,21,0)_40%,rgba(12,26,21,0.94)_100%)]"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                      <span className="rounded-full border border-bone/25 bg-ink/45 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-bone/80 backdrop-blur-sm">
                        {photo.consent === "recorded"
                          ? photo.credit
                          : `${photo.credit} · consent review`}
                      </span>
                      <h2 className="mt-3 font-display text-2xl text-bone md:text-[1.7rem]">
                        {photo.kicker}
                      </h2>
                      <p className="mt-1 max-w-xl text-[0.78rem] leading-relaxed text-bone/75">
                        {photo.caption} {photo.place}.
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-8 mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/70">
            Service photography
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {serviceArt.map((art, index) => (
              <Reveal key={art.slug} delay={index * 70}>
                <figure className="group relative overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-ink">
                  <Photo
                    src={art.src}
                    alt={art.alt}
                    width={art.width}
                    height={art.height}
                    sizes="(max-width: 639px) 92vw, 46vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,26,21,0)_30%,rgba(12,26,21,0.9)_100%)]"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="rounded-full border border-bone/25 bg-ink/40 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-bone/80 backdrop-blur-sm">
                      {art.credit}
                    </span>
                    <h2 className="mt-3 font-display text-2xl text-bone">
                      {art.kicker}
                    </h2>
                    <p className="mt-1 max-w-sm text-[0.75rem] leading-relaxed text-bone/70">
                      {art.action} · {art.place}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <PendingNote title="What will be published">
              Field photography and video only after a consent record exists for
              every identifiable person, including guardian consent for minors, with
              a named safeguarding reviewer&rsquo;s approval and a review date.
            </PendingNote>
            <PendingNote title="Metadata is stripped">
              Uploaded images are processed server-side to remove EXIF and GPS data
              before storage, so a photograph cannot reveal a home, school or care
              home location. Licensed photographs carry no BBVF location data.
            </PendingNote>
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] border border-ink/10 bg-paper p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl text-ink">
                  Need a photograph removed?
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink/70">
                  A beneficiary, family member or guardian can request removal at any
                  time, without giving a reason.
                </p>
              </div>
              <Link
                href="/safeguarding"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-bone hover:bg-ink-3"
              >
                Takedown request
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
