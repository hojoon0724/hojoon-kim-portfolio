import { StaggeredReveal, StaggeredTextReveal } from "@/components/1-atoms";
import Image from "next/image";
import { Children } from "react";

// layout shared by every HomeRower section
export const homeRowerSectionClassName =
  "px-md lg:px-xl py-3xl flex flex-col items-center justify-center";
export const homeRowerInnerClassName = "gap-3xl flex w-full max-w-7xl flex-col";
// one feature per screen: its text on one side, the app's UI on the other
export const homeRowerFeatureGridClassName =
  "gap-3xl grid w-full max-w-prose items-center md:max-w-7xl md:grid-cols-2";

// every section comes in from top to bottom, the way rcnm's do.
// each value is when that part starts, in ms after it comes into view
export const homeRowerTiming = {
  eyebrow: 100,
  title: 250,
  body: 700,
  bodyStagger: 150,
  media: 600,
  listStagger: 100,
};
export const homeRowerTitleStaggerMs = 35;

// a light UI component on the page background: the PNGs have transparent edges and their own shadows
export function HomeRowerImage({
  src,
  alt,
  width,
  height,
  className = "",
  sizes = "(max-width: 80rem) 100vw, 80rem",
  eager = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`h-auto w-full ${className}`}
    />
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="roboto-mono rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[0.85em] text-neutral-900">
      {children}
    </kbd>
  );
}

// a section's eyebrow, title and body. the title comes in word by word; the body's children
// (paragraphs, lists) come in one after another, starting once the title is mostly in
export function HomeRowerSectionIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  const titleDoneMs =
    homeRowerTiming.title + title.split(" ").length * homeRowerTitleStaggerMs;
  return (
    <div className="gap-md flex max-w-prose flex-col">
      <StaggeredReveal delayMs={homeRowerTiming.eyebrow}>
        <h5 className="text-neutral-500">{eyebrow}</h5>
      </StaggeredReveal>
      <StaggeredTextReveal
        tag="h2"
        text={title}
        className="text-balance"
        delayMs={homeRowerTiming.title}
        staggerMs={homeRowerTitleStaggerMs}
      />
      <StaggeredReveal
        className="gap-sm flex flex-col text-base leading-relaxed text-pretty text-neutral-600"
        delayMs={Math.max(homeRowerTiming.body, titleDoneMs)}
        staggerMs={homeRowerTiming.bodyStagger}
      >
        {Children.toArray(children)}
      </StaggeredReveal>
    </div>
  );
}
