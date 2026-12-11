import { StaggeredReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import { HomeRowerKeyJobs } from "./HomeRowerKeyJobs";
import {
  HomeRowerSectionIntro,
  Kbd,
  homeRowerFeatureGridClassName,
  homeRowerSectionClassName,
  homeRowerTiming,
} from "./HomeRowerShared";

// one key, two jobs: the home row with a changing layout beside what tapping and holding do
export function HomeRowerHowItWorks({ id }: { id: string }) {
  return (
    <ProjectSectionSnapTargetContainer
      id={id}
      tag="section"
      snapToEnd
      className={homeRowerSectionClassName}
    >
      <div className={homeRowerFeatureGridClassName}>
        <div className="mx-auto md:order-2">
          <HomeRowerSectionIntro
            eyebrow="How it works"
            title="One key, two jobs."
          >
            <p>
              HomeRower gives the keys your fingers rest on a second job. Tap
              one and it types its letter, exactly as before. Hold it a little
              longer and it becomes a modifier until you let go.
            </p>
            <p>
              Which key becomes Shift, Control, Option or Command is up to you,
              and so is how long a hold takes. With the Default layout, hold{" "}
              <Kbd>F</Kbd> and tap <Kbd>C</Kbd> to copy, or hold <Kbd>F</Kbd>{" "}
              and tap <Kbd>Z</Kbd> to undo, without your hands leaving the
              middle of the keyboard.
            </p>
            <p>
              And when you&apos;re typing fast and keys overlap, HomeRower knows
              you meant letters, not shortcuts, so your words come out the way
              you typed them.
            </p>
          </HomeRowerSectionIntro>
        </div>
        <StaggeredReveal className="md:order-1" delayMs={homeRowerTiming.media}>
          <div>
            <HomeRowerKeyJobs />
          </div>
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
