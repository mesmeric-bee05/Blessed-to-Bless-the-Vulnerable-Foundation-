"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "@/components/ui/icons";
import type { ServiceArt } from "@/content/service-art";
import { Photo } from "@/components/ui/Photo";

export type ShowcaseItem = {
  slug: string;
  title: string;
  summary: string;
  beneficiaryGroup: string;
  href: string;
  art: ServiceArt;
};

/**
 * The humanitarian services index. A single large window shows the service being
 * delivered while the numbered list beside it explains, in concrete actions,
 * who receives it. Selecting a service swaps the window; on narrow screens each
 * service carries its own artwork so nothing is hidden off-screen.
 */
export function ServicesShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = items[active] ?? items[0];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % items.length),
      7400,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, items.length]);

  if (!current) return null;

  return (
    <div
      className="mt-11 grid gap-9 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* ------------------------------------------------------------ index */}
      <div className="order-2 lg:order-1">
        <ul>
          {items.map((item, index) => {
            const selected = index === active;
            return (
              <li
                key={item.slug}
                className={`border-t border-ink/12 ${
                  index === items.length - 1 ? "border-b" : ""
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={selected}
                    aria-controls={`service-panel-${item.slug}`}
                    className="group flex w-full items-start gap-4 py-5 text-left md:gap-5"
                  >
                    <span
                      className={`tnum mt-1.5 font-display text-[0.72rem] transition-colors ${
                        selected ? "text-clay" : "text-ink/70"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-[1.4rem] leading-tight transition-colors duration-300 md:text-[1.6rem] ${
                          selected
                            ? "text-ink"
                            : "text-ink/60 group-hover:text-ink"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-1.5 block max-w-md text-[0.7rem] leading-relaxed text-ink/70">
                        {item.art.place}
                      </span>
                    </span>
                    <ChevronDown
                      className={`mt-2 h-4 w-4 shrink-0 transition-transform duration-300 ${
                        selected ? "rotate-180 text-clay" : "text-ink/70"
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`service-panel-${item.slug}`}
                  className={`grid transition-all duration-500 ease-[var(--ease-out-soft)] ${
                    selected
                      ? "grid-rows-[1fr] pb-6 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {/* Only the open panel carries its photograph, so a phone
                        never downloads the three collapsed ones. */}
                    {selected && (
                      <Photo
                        src={item.art.src}
                        alt={item.art.alt}
                        width={item.art.width}
                        height={item.art.height}
                        sizes="(max-width: 1023px) 92vw, 1px"
                        className="mb-5 aspect-[3/2] w-full rounded-2xl border border-ink/10 object-cover lg:hidden"
                      />
                    )}
                    <p className="max-w-xl text-sm leading-relaxed text-ink/70">
                      {item.art.caption}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-1">
                      {item.art.steps.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-[0.8rem] text-ink/75"
                        >
                          <span
                            className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-clay"
                            aria-hidden="true"
                          />
                          {step}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="group/link mt-5 inline-flex min-h-[32px] items-center gap-1.5 border-b border-ink/20 pb-0.5 text-[0.8rem] font-semibold text-ink transition-colors hover:border-clay hover:text-clay"
                    >
                      Open the programme
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ----------------------------------------------------------- window */}
      <div className="order-1 hidden lg:order-2 lg:sticky lg:top-28 lg:block">
        <figure className="art-window relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-ink/15 bg-ink shadow-[0_40px_80px_-45px_rgba(12,26,21,0.65)] lg:aspect-[4/5]">
          {items.map((item, index) => (
            <Photo
              key={item.slug}
              src={item.art.src}
              alt={index === active ? item.art.alt : ""}
              width={item.art.width}
              height={item.art.height}
              sizes="(max-width: 1023px) 1px, 40vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-[var(--ease-out-soft)] ${
                index === active ? "art-drift opacity-100" : "opacity-0"
              }`}
            />
          ))}

          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,26,21,0.55)_0%,rgba(12,26,21,0)_30%,rgba(12,26,21,0.9)_100%)]"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5">
            <span className="rounded-full border border-bone/25 bg-ink/45 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-bone/85 backdrop-blur-sm">
              {current.art.action}
            </span>
            <span className="tnum shrink-0 font-display text-[0.7rem] text-bone/70">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
          </div>

          <figcaption
            key={current.slug}
            className="caption-in absolute inset-x-0 bottom-0 p-5 md:p-6"
          >
            <p className="font-display text-[1.25rem] leading-tight text-bone md:text-[1.5rem]">
              {current.title}
            </p>
            <p className="mt-2 max-w-sm text-[0.8rem] leading-relaxed text-bone/75">
              {current.summary}
            </p>
            <p className="mt-2.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-bone/55">
              {current.art.credit}
            </p>
          </figcaption>
        </figure>

        <p className="mt-3 text-[0.62rem] leading-relaxed text-ink/70">
          Photographs are labelled individually. Where BBVF has supplied its own
          photograph of the work it is shown and credited as such; otherwise a
          licensed photograph represents the service and is labelled
          &ldquo;Representative photograph&rdquo;.
        </p>
      </div>
    </div>
  );
}
