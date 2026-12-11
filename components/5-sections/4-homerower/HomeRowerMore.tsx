import { StaggeredReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import {
  HomeRowerImage,
  HomeRowerSectionIntro,
  homeRowerInnerClassName,
  homeRowerSectionClassName,
  homeRowerTiming,
} from "./HomeRowerShared";

// the little things, as bento tiles. a detail with an image gets a full-row tile
const details: {
  title: string;
  text: string;
  image?: { src: string; alt: string; width: number; height: number };
}[] = [
  {
    title: "Match it to the way you type",
    text: "Everyone types a little differently. If a letter comes out wrong, the Event Viewer shows what each key did, and two sliders adjust the timing until it feels right.",
    image: {
      src: "/homerower/window-event-viewer.png",
      alt: "The Event Viewer window, with a timeline of recent key presses and what they typed.",
      width: 2000,
      height: 738,
    },
  },
  {
    title: "Presets for different jobs",
    text: "Keep one setup for writing and another for coding or games, and switch in a click.",
  },
  {
    title: "Share or back up",
    text: "Export a preset to a file to share it, or back your presets up to your own iCloud to use on another Mac.",
  },
  {
    title: "Choose your keyboards",
    text: "Use it on your laptop's keyboard, a desk keyboard, or both. HomeRower remembers each one.",
  },
  {
    title: "Caps Lock included",
    text: "Caps Lock can take a modifier when held, too. It goes back to normal when you quit.",
  },
  {
    title: "Starts with your Mac",
    text: "HomeRower sits quietly in the menu bar and can open at login, so it's ready when you are.",
  },
  {
    title: "Nothing leaves your Mac",
    text: "No accounts and no analytics. HomeRower handles each key press as it happens and never saves what you type.",
  },
];

// the tiles come in after the intro, one after another
const tilesDelayMs = 900;

export function HomeRowerMore({ id }: { id: string }) {
  return (
    <ProjectSectionSnapTargetContainer
      id={id}
      tag="section"
      snapToEnd
      className={homeRowerSectionClassName}
    >
      <div className={homeRowerInnerClassName}>
        <HomeRowerSectionIntro eyebrow="And more" title="The little things.">
          <p>Small touches that make it easy to live with every day.</p>
        </HomeRowerSectionIntro>
        {/* a bento: one square tile per detail. a detail with an image takes a full row,
            its text beside the image in three columns and above it in two */}
        <StaggeredReveal
          tag="ul"
          className="gap-md grid sm:grid-cols-2 lg:grid-cols-3"
          delayMs={tilesDelayMs}
          staggerMs={homeRowerTiming.listStagger}
          threshold={0.1}
        >
          {details.map((detail) => (
            <li
              key={detail.title}
              className={`p-lg border border-neutral-300 bg-neutral-100 ${detail.image ? "gap-lg grid items-center sm:col-span-2 lg:col-span-3 lg:grid-cols-3" : ""}`}
            >
              <div className="gap-xs flex flex-col">
                <h4>{detail.title}</h4>
                <p className="leading-relaxed text-neutral-600">
                  {detail.text}
                </p>
              </div>
              {detail.image && (
                <div className="lg:col-span-2">
                  <HomeRowerImage
                    {...detail.image}
                    sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 90vw, 54rem"
                  />
                </div>
              )}
            </li>
          ))}
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
