import { StaggeredReveal, StaggeredTextReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import Image from "next/image";
import { HomeRowerDemo } from "./HomeRowerDemo";
import { homeRowerSectionClassName } from "./HomeRowerShared";

// the landing comes in from top to bottom, the same way rcnm's founding strip does.
// each value is when that part starts, in ms after it comes into view
const overviewTiming = {
  appName: 100,
  title: 400,
  paragraph: 700,
  paragraphDone: 1300,
  demo: 1300,
  // the keyboard starts once the demo has faded in and had a moment on screen
  demoPlay: 1300,
};
const titleStaggerMs = 35;

const introParagraph =
  "Copy, paste, undo, switch apps: the shortcuts you use all day send your fingers reaching for the corners of the keyboard. HomeRower lets the keys your fingers already rest on do that job instead.";

// what it is, centered in the viewport, with the demo sized to fit under it. not in the section nav
export function HomeRowerOverview({ id }: { id: string }) {
  return (
    <ProjectSectionSnapTargetContainer
      id={id}
      tag="header"
      snapToEnd
      className={homeRowerSectionClassName}
    >
      <div className="gap-3xl flex h-full w-full max-w-7xl flex-col items-center justify-center text-center">
        <div className="gap-lg flex flex-col items-center">
          <StaggeredReveal delayMs={overviewTiming.appName}>
            <div className="gap-md flex items-center text-left">
              <Image
                src="/homerower/homerower-icon.png"
                alt="HomeRower app icon"
                width={512}
                height={512}
                loading="eager"
                className="h-14 w-14 md:h-16 md:w-16"
              />
              <div className="flex flex-col">
                <span className="roboto-wide text-xl font-bold md:text-2xl">
                  HomeRower
                </span>
                <span className="roboto-mono text-sm text-neutral-500">
                  for Mac
                </span>
              </div>
            </div>
          </StaggeredReveal>
          <div className="gap-md pt-xl flex flex-col items-center">
            <StaggeredTextReveal
              tag="h2"
              text="Shortcuts without the stretch."
              className="text-balance"
              delayMs={overviewTiming.title}
              staggerMs={titleStaggerMs}
            />
            <StaggeredTextReveal
              tag="p"
              text={introParagraph}
              className="max-w-prose text-base leading-relaxed text-balance text-neutral-600"
              delayMs={overviewTiming.paragraph}
              finishByMs={overviewTiming.paragraphDone}
            />
          </div>
        </div>

        {/* as wide as the height left under the text allows: the keyboard is 14.5 by 5 keys */}
        <StaggeredReveal
          className="py-2xl w-full md:max-w-[clamp(24rem,calc((100dvh-40rem)*2),64rem)]"
          delayMs={overviewTiming.demo}
        >
          {/* a plain element, so it takes the reveal's delay */}
          <div>
            <HomeRowerDemo startDelayMs={overviewTiming.demoPlay} />
          </div>
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
