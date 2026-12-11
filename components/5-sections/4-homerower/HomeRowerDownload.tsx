import { StaggeredReveal, StaggeredTextReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import Image from "next/image";
import Link from "next/link";
import {
  HomeRowerImage,
  homeRowerSectionClassName,
  homeRowerTitleStaggerMs,
} from "./HomeRowerShared";

// TODO: set storeUrl once the App Store listing is live, and update the status line to match
const availability = {
  status: "Coming soon to the Mac App Store.",
  storeUrl: null as string | null,
  requirements: [
    "macOS 26 or later",
    "Any keyboard, including the one built into your MacBook",
    "Accessibility access, which HomeRower walks you through on first launch",
  ],
};

// each value is when that part starts, in ms after it comes into view
const downloadTiming = {
  icon: 100,
  title: 300,
  details: 700,
  detailsStagger: 120,
  window: 400,
};

// the download details beside the whole settings window, capped to the screen's height
export function HomeRowerDownload({ id }: { id: string }) {
  return (
    <ProjectSectionSnapTargetContainer
      id={id}
      tag="section"
      className={homeRowerSectionClassName}
    >
      <div className="gap-3xl grid w-full max-w-7xl items-center md:grid-cols-2">
        <div className="gap-lg mx-auto flex w-full max-w-prose flex-col items-center text-center md:order-2 md:items-start md:text-left">
          <StaggeredReveal delayMs={downloadTiming.icon}>
            <Image
              src="/homerower/homerower-icon.png"
              alt=""
              width={512}
              height={512}
              className="h-20 w-20 md:h-24 md:w-24"
            />
          </StaggeredReveal>
          <StaggeredTextReveal
            tag="h2"
            text="Give your pinkies a break."
            className="text-balance"
            delayMs={downloadTiming.title}
            staggerMs={homeRowerTitleStaggerMs}
          />
          <StaggeredReveal
            className="gap-lg flex flex-col items-center md:items-start"
            delayMs={downloadTiming.details}
            staggerMs={downloadTiming.detailsStagger}
          >
            <p className="text-base leading-relaxed text-pretty text-neutral-600">
              {availability.status}
            </p>
            {availability.storeUrl && (
              <a
                href={availability.storeUrl}
                className="roboto-mono px-lg py-sm rounded-full bg-neutral-900 font-semibold text-white transition-opacity hover:opacity-80"
              >
                Get it on the Mac App Store
              </a>
            )}
            <ul className="gap-xs flex flex-col text-base leading-relaxed text-neutral-600">
              {availability.requirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
            <Link
              href="/homerower/privacy-policy"
              className="roboto-mono text-sm font-semibold underline underline-offset-4"
            >
              Privacy Policy
            </Link>
          </StaggeredReveal>
        </div>
        <StaggeredReveal delayMs={downloadTiming.window}>
          <div>
            <HomeRowerImage
              src="/homerower/window-settings.png"
              alt="HomeRower's settings window: the tutorial, launch options, which keyboards to use, timing, the key map, iCloud backup and a field to try it in."
              width={1120}
              height={2260}
              sizes="(max-width: 48rem) 24rem, 32rem"
              className="mx-auto max-h-[calc(100dvh-var(--spacing-nav)-6rem)] w-auto! max-w-sm drop-shadow-2xl md:max-w-full"
            />
          </div>
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
