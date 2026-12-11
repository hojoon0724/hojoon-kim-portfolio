import { StaggeredReveal } from "@/components/1-atoms";
import { ProjectSectionSnapTargetContainer } from "@/components/4-organisms";
import {
  HomeRowerImage,
  HomeRowerSectionIntro,
  Kbd,
  homeRowerFeatureGridClassName,
  homeRowerSectionClassName,
  homeRowerTiming,
} from "./HomeRowerShared";

const layers = [
  {
    src: "/homerower/keyboard-layer-1-arrows.png",
    alt: "The keyboard while G is held: I J K L become the up, left, down and right arrows.",
    caption: "Hold G: arrows on I J K L",
  },
  {
    src: "/homerower/keyboard-layer-3-numbers.png",
    alt: "The keyboard while C is held: the right hand's keys become a number pad, and the left hand's keys become brackets and symbols.",
    caption: "Hold C: a number pad and symbols",
  },
];

const layersStaggerMs = 200;

export function HomeRowerLayers({ id }: { id: string }) {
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
            eyebrow="Layers"
            title="Arrows and numbers, right under your fingers."
          >
            <p>
              A held key can also change what the rest of the keyboard does.
              Hold <Kbd>G</Kbd> and the keys under your right hand become
              arrows. Hold <Kbd>C</Kbd> and they become a number pad. Let go,
              and everything is back to normal.
            </p>
            <p>
              It&apos;s handy on a laptop, where the arrow keys are tiny and
              there&apos;s no number pad at all. To change what a key sends,
              click it and press the key or shortcut you want.
            </p>
          </HomeRowerSectionIntro>
        </div>
        <StaggeredReveal
          className="gap-md flex flex-col md:order-1"
          delayMs={homeRowerTiming.media}
          staggerMs={layersStaggerMs}
        >
          {layers.map((layer) => (
            <figure key={layer.src} className="gap-sm flex flex-col">
              <HomeRowerImage
                src={layer.src}
                alt={layer.alt}
                width={2432}
                height={860}
                sizes="(max-width: 64rem) 100vw, 40rem"
              />
              <figcaption className="roboto-mono text-sm text-neutral-500">
                {layer.caption}
              </figcaption>
            </figure>
          ))}
        </StaggeredReveal>
      </div>
    </ProjectSectionSnapTargetContainer>
  );
}
