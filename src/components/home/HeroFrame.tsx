"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "@/components/ui/icons";
import { Photo } from "@/components/ui/Photo";

export type HeroFrameItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  kicker: string;
  action: string;
  href: string;
  /** Real photography and licensed photography are labelled differently. */
  kind?: "photograph";
  /** Who supplied the photograph: BBVF itself, or a licensed library. */
  credit?: "bbvf" | "stock";
  /** Provenance is true but the consent record is still outstanding. */
  note?: string;
};

/**
 * The hero's evidence window. Photographs rotate slowly behind a fixed caption so
 * that a first-time visitor sees what BBVF actually does before reading a single
 * sentence of body copy. Motion stops on hover, on keyboard focus, and entirely
 * when the visitor asks for reduced motion.
 *
 * On a phone the window can also be swiped left and right: a horizontal drag of
 * more than ~48px moves one photograph on. The drag only counts when it is
 * clearly horizontal, so vertical page scrolling is never swallowed, and a
 * visible previous/next pair gives the same control to anyone who cannot swipe.
 */
export function HeroFrame({ items }: { items: HeroFrameItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // The incoming frame is only fetched once the page has had a moment to
  // settle. Mounting it immediately made a phone download two hero photographs
  // before first paint; the fade still completes, because the frame is in the
  // document long before the 6.4s rotation.
  const [armed, setArmed] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = items[active] ?? items[0];

  const step = useCallback(
    (direction: number) => {
      if (items.length < 2) return;
      setActive((index) => (index + direction + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setArmed(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % items.length),
      6400,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, items.length]);

  function onTouchStart(event: React.TouchEvent<HTMLElement>) {
    const point = event.touches[0];
    if (!point) return;
    touch.current = { x: point.clientX, y: point.clientY };
  }

  function onTouchEnd(event: React.TouchEvent<HTMLElement>) {
    const start = touch.current;
    touch.current = null;
    const point = event.changedTouches[0];
    if (!start || !point) return;
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    // Ignore vertical scrolls and short taps.
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    step(dx < 0 ? 1 : -1);
  }

  if (!current) return null;

  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photographs of BBVF's work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_70%_20%,rgba(217,162,83,0.22),transparent_60%)] blur-2xl"
        aria-hidden="true"
      />

      <figure
        className="art-window relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-bone/15 bg-ink-2 shadow-[0_50px_90px_-45px_rgba(0,0,0,0.85)] sm:aspect-[5/4] lg:aspect-[4/5]"
        style={{ touchAction: "pan-y" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Only the current photograph and (once the page has settled) the next
            one are in the document, so a phone downloads two images for the
            rotation rather than all of them — and nothing extra before first
            paint. The incoming frame is mounted well before the cross-fade
            starts, so the transition still reads as a fade. */}
        {items.map((item, index) => {
          const isCurrent = index === active;
          const isNext = armed && index === (active + 1) % items.length;
          if (!isCurrent && !isNext) return null;
          return (
            <Photo
              key={item.id}
              src={item.src}
              alt={isCurrent ? item.alt : ""}
              width={item.width}
              height={item.height}
              priority={index === 0}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 70vw, 38vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-[var(--ease-out-soft)] ${
                isCurrent ? "art-drift opacity-100" : "opacity-0"
              }`}
            />
          );
        })}

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,26,21,0.12)_0%,rgba(12,26,21,0)_35%,rgba(12,26,21,0.82)_100%)]"
          aria-hidden="true"
        />

        <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
          <p className="flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ochre">
            <span className="h-1.5 w-1.5 rounded-full bg-ochre" aria-hidden="true" />
            {current.kicker}
          </p>
          <p
            key={current.id}
            className="caption-in mt-2 max-w-[26ch] font-display text-[1.15rem] leading-[1.3] text-bone md:text-[1.3rem]"
          >
            {current.action}
          </p>
          <Link
            href={current.href}
            className="mt-3 inline-flex min-h-[32px] items-center gap-1.5 border-b border-bone/30 pb-0.5 text-[0.76rem] font-semibold text-bone/85 transition-colors hover:border-ochre hover:text-ochre"
          >
            See this work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </figcaption>

        <span className="absolute right-4 top-4 rounded-full border border-bone/25 bg-ink/45 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-bone/80 backdrop-blur-sm">
          {current.credit === "bbvf" ? "BBVF photograph" : "Representative photograph"}
          {current.note ? ` \u00b7 ${current.note}` : ""}
        </span>
      </figure>

      <div className="mt-4 flex items-center gap-2">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            aria-current={index === active ? "true" : undefined}
            className="group relative h-6 flex-1"
          >
            <span className="sr-only">{`Show: ${item.kicker}`}</span>
            <span
              className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 transition-colors duration-500 ${
                index === active
                  ? "bg-ochre"
                  : "bg-bone/20 group-hover:bg-bone/40"
              }`}
            />
          </button>
        ))}
        <span className="tnum ml-1 text-[0.6rem] uppercase tracking-[0.16em] text-bone/50">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>

        <div className="ml-1 flex items-center gap-1">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photograph"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bone/25 text-bone/75 transition-colors hover:border-ochre hover:text-ochre"
          >
            <ChevronDown className="h-4 w-4 rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photograph"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bone/25 text-bone/75 transition-colors hover:border-ochre hover:text-ochre"
          >
            <ChevronDown className="h-4 w-4 -rotate-90" />
          </button>
        </div>
      </div>
      <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-bone/45 sm:hidden">
        Swipe the photograph
      </p>
    </div>
  );
}
