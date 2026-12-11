import {
  ProjectPageSnapContainer,
  ProjectSectionNav,
} from "@/components/4-organisms";
import {
  HomeRowerDownload,
  HomeRowerHowItWorks,
  HomeRowerLayers,
  HomeRowerMore,
  HomeRowerNoConfig,
  HomeRowerOverview,
} from "@/components/5-sections";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "HomeRower | Shortcuts without the stretch",
  description:
    "HomeRower is a Mac app that lets the keys under your fingers double as Shift, Control, Option and Command. Set it up by clicking, not by writing config files.",
};

export default function HomeRowerPage() {
  const homerowerSections = [
    {
      id: "how-it-works",
      fullNavLabel: "How It Works",
      shortNavLabel: "How It Works",
    },
    { id: "no-config", fullNavLabel: "No Config", shortNavLabel: "Setup" },
    { id: "layers", fullNavLabel: "Layers", shortNavLabel: "Layers" },
    { id: "more", fullNavLabel: "More", shortNavLabel: "More" },
    {
      id: "download",
      fullNavLabel: "Download",
      shortNavLabel: "Download",
    },
  ];

  return (
    <ProjectPageSnapContainer
      projectId="homerower"
      className="bg-[#f5f5f7] text-neutral-900"
    >
      <ProjectSectionNav
        projectId="homerower"
        sectionIds={homerowerSections.map((section) => section.id)}
        fullLabels={homerowerSections.map((section) => section.fullNavLabel)}
        shortLabels={homerowerSections.map((section) => section.shortNavLabel)}
      />

      {/* overview: the landing, deliberately left out of the nav */}
      <HomeRowerOverview id="overview" />

      {/* one key, two jobs */}
      <HomeRowerHowItWorks id="how-it-works" />

      {/* features, one per section */}
      <HomeRowerNoConfig id="no-config" />
      <HomeRowerLayers id="layers" />
      <HomeRowerMore id="more" />

      {/* download */}
      <HomeRowerDownload id="download" />
    </ProjectPageSnapContainer>
  );
}
