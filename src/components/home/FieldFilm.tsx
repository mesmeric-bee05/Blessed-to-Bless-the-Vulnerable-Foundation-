import Link from "next/link";
import { fieldPhoto } from "@/content/service-art";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";

export type FieldFilmSource = {
  src: string;
  /** WebVTT caption file. Without one the clip is not published. */
  captions: string | null;
  poster: string | null;
  transcriptHref: string | null;
  durationLabel: string | null;
};

const steps = [
  {
    title: "A list, not a guess",
    body: "The home, family or carer names what is actually missing before anything is bought or collected.",
  },
  {
    title: "Delivered with a name attached",
    body: "Supplies are handed to a specific child, older person or veteran and recorded against that need.",
  },
  {
    title: "Followed up, not photographed",
    body: "A return visit checks whether the item solved the problem. Consent decides what is ever published.",
  },
];

/**
 * The wide "in the field" band.
 *
 * A clip is shown only when BBVF supplies it together with a caption file: an
 * uncaptioned video would exclude deaf and hard-of-hearing visitors, so the
 * photograph stays in place until both exist. The consent line is part of the
 * player, not a footnote, because the whole point of the band is to show real
 * work without turning the people in it into decoration.
 *
 * Environment:
 *   NEXT_PUBLIC_BBVF_FIELD_FILM            e.g. /media/field-visit.mp4
 *   NEXT_PUBLIC_BBVF_FIELD_FILM_CAPTIONS   e.g. /media/field-visit.en.vtt
 *   NEXT_PUBLIC_BBVF_FIELD_FILM_POSTER     e.g. /photos/bbvf-elderly-delivery.jpg
 *   NEXT_PUBLIC_BBVF_FIELD_FILM_TRANSCRIPT e.g. /stories/a-november-drive
 *   NEXT_PUBLIC_BBVF_FIELD_FILM_DURATION   e.g. 0:38
 */
export function FieldFilm({ film }: { film?: FieldFilmSource | null }) {
  const playable = Boolean(film?.src && film?.captions);

  return (
    <section className="relative overflow-hidden bg-ink text-bone">
      <div
        className="woven-dark pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div className="wrap relative z-10 section">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-ochre">In the field</p>
            <h2 className="display-sm mt-3 text-bone">
              From a needs list to a doorstep.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/65 md:text-base">
              Every delivery starts with someone saying exactly what is missing
              and ends with a visit that asks whether it helped. That loop —
              listen, supply, follow up — is the whole method.
            </p>
          </div>
          <Link
            href="/stories"
            className="group inline-flex shrink-0 items-center gap-1.5 border-b border-bone/25 pb-1 text-sm font-semibold text-bone transition-colors hover:border-ochre hover:text-ochre"
          >
            Field updates
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <figure className="art-window relative mt-9 overflow-hidden rounded-[1.6rem] border border-bone/12 bg-ink-2">
          {playable && film ? (
            <video
              className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
              controls
              playsInline
              preload="metadata"
              poster={film.poster ?? fieldPhoto.src}
            >
              <source src={film.src} type="video/mp4" />
              <track
                kind="captions"
                src={film.captions!}
                srcLang="en"
                label="English"
                default
              />
              Your browser cannot play this video.{" "}
              {film.transcriptHref ? (
                <a href={film.transcriptHref} className="underline">
                  Read the transcript instead.
                </a>
              ) : (
                "A written field update is available on the stories page."
              )}
            </video>
          ) : (
            <Photo
              src={fieldPhoto.src}
              alt={fieldPhoto.alt}
              width={fieldPhoto.width}
              height={fieldPhoto.height}
              sizes="(max-width: 767px) 92vw, 74vw"
              className="film-pan aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
            />
          )}
          <span className="absolute right-4 top-4 rounded-full border border-bone/25 bg-ink/55 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-bone/85 backdrop-blur-sm">
            {playable ? "Field film" : "Photograph supplied by BBVF"}
          </span>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(12,26,21,0)_0%,rgba(12,26,21,0.88)_100%)] p-4 text-[0.72rem] leading-relaxed text-bone/85 md:p-5">
            {playable && film
              ? `Field footage published with recorded consent, captioned in English${
                  film.durationLabel ? ` · ${film.durationLabel}` : ""
                }.`
              : `${fieldPhoto.caption} ${fieldPhoto.place}.`}
          </figcaption>
        </figure>

        {playable && film?.transcriptHref && (
          <p className="mt-3 text-[0.7rem] text-bone/60">
            Prefer to read?{" "}
            <a
              href={film.transcriptHref}
              className="underline decoration-bone/30 underline-offset-2 hover:text-bone"
            >
              The transcript of this clip
            </a>{" "}
            is published alongside it.
          </p>
        )}

        <ol className="mt-9 grid gap-6 border-t border-bone/15 pt-8 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="tnum font-display text-[0.7rem] text-ochre">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-display text-[1.15rem] leading-tight text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-bone/65">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/donate"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-clay-dark"
          >
            Fund the next supply run
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/get-involved#volunteer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-bone/25 px-6 py-3.5 text-sm font-semibold text-bone transition-colors hover:border-bone/60 hover:bg-bone/[0.06]"
          >
            Join a delivery team
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
