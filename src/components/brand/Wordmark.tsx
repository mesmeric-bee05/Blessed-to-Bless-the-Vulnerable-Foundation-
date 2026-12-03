import Link from "next/link";

/**
 * The foundation's own logo — a dove held in two hands over a blue and green
 * roundel — supplied by BBVF in its Organization Profile. It is used as the
 * header mark rather than redrawn, because the mark was designed by BBVF's
 * founder and is part of the organisation's identity.
 *
 * The image keeps a white plate so the artwork reads cleanly on the dark header
 * without the dove's white body turning into a hole.
 */
export function LogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <img
      src="/brand/bbvf-mark.png"
      alt=""
      width={144}
      height={144}
      decoding="async"
      className={`${className} shrink-0 rounded-full bg-white object-contain p-[2px] ring-1 ring-black/10`}
    />
  );
}

export function Wordmark({ tone = "ink" }: { tone?: "ink" | "bone" }) {
  const colour = tone === "ink" ? "text-ink" : "text-bone";
  return (
    <Link href="/" className={`group flex items-center gap-3 ${colour}`}>
      <span className="transition-transform duration-500 group-hover:scale-[1.06]">
        <LogoMark className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12" />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1.25rem] font-semibold tracking-tight sm:text-[1.35rem] md:text-[1.5rem]">
          BBVF
        </span>
        <span className="mt-1 hidden max-w-[11rem] text-[0.52rem] font-medium uppercase leading-[1.35] tracking-[0.12em] opacity-75 sm:block md:max-w-[13rem] md:tracking-[0.14em]">
          Blessed to Bless the Vulnerable Foundation
        </span>
        {/* The link text is the accessible name, so no aria-label is used: a
            label that does not contain the visible words fails WCAG 2.5.3
            (label in name), which is exactly what an aria-label here caused. */}
        <span className="sr-only">, home page</span>
      </span>
    </Link>
  );
}
