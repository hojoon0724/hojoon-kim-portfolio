import { StaggeredReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import { HomeRowerKeyAssignDemo } from "./HomeRowerKeyAssignDemo";
import {
  HomeRowerSectionIntro,
  homeRowerFeatureGridClassName,
  homeRowerSectionClassName,
  homeRowerTiming,
} from "./HomeRowerShared";

// what's different from editing a text file, listed beside the settings window
const noSetupPoints = [
  {
    title: "Click a key to change it",
    text: "The keyboard on screen is the settings. Pick a key, then choose what it does when you hold it.",
  },
  {
    title: "Ready out of the box",
    text: "HomeRower starts with a layout that works, so you can try it before changing anything.",
  },
  {
    title: "Easy to step back",
    text: "Switch it off from the menu bar whenever you like, and your keyboard is back to normal right away.",
  },
];

// the tiles come in after the intro's paragraph
const pointsDelayMs = 1000;

export function HomeRowerNoConfig({ id }: { id: string }) {
  return (
    <ProjectSectionSnapTargetContainer
      id={id}
      tag="section"
      snapToEnd
      className={homeRowerSectionClassName}
    >
      <div className={homeRowerFeatureGridClassName}>
        <div className="gap-md mx-auto flex flex-col">
          <HomeRowerSectionIntro
            eyebrow="No config files"
            title="Set it up the way you set up anything else on a Mac."
          >
            <p>
              Keyboard enthusiasts have used this trick for years, but getting
              it usually meant editing text files, learning a scripting format
              or flashing new firmware onto a special keyboard. HomeRower is a
              regular Mac app with a regular window, and it works with the
              keyboard you already have.
            </p>
          </HomeRowerSectionIntro>
          <StaggeredReveal
            tag="ul"
            className="gap-md pt-sm flex max-w-prose md:flex-col"
            delayMs={pointsDelayMs}
            staggerMs={homeRowerTiming.listStagger}
          >
            {noSetupPoints.map((point) => (
              <li
                key={point.title}
                className="gap-xs p-lg flex flex-1 flex-col border border-neutral-300 bg-neutral-100"
              >
                <h4 className="text-neutral-900">{point.title}</h4>
                <p className="text-base text-neutral-600">{point.text}</p>
              </li>
            ))}
          </StaggeredReveal>
        </div>
        <StaggeredReveal delayMs={homeRowerTiming.media}>
          <div>
            <HomeRowerKeyAssignDemo />
          </div>
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
