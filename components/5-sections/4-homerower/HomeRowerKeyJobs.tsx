"use client";

import { useEffect, useRef, useState } from "react";
import { HomeRowerKeycaps } from "./HomeRowerKeycap";

const homeRow = ["a", "s", "d", "f", "j", "k", "l", ";"];

const modifierNames: Record<string, string> = {
  "⇧": "Shift",
  "⌃": "Control",
  "⌥": "Option",
  "⌘": "Command",
};

// home-row orders people use, left hand from the pinky in. the right hand mirrors the left.
// each gives F a different modifier, so the Hold tile changes every time
const layouts = [
  ["⇧", "⌃", "⌥", "⌘"], // HomeRower's Default
  ["⌘", "⌥", "⌃", "⇧"],
  ["⌘", "⌥", "⇧", "⌃"],
  ["⌃", "⌘", "⇧", "⌥"],
];

const toKeyMap = (left: string[]) => {
  const right = [...left].reverse();
  return Object.fromEntries(
    homeRow.map((key, index) => [
      key,
      index < 4 ? left[index] : right[index - 4],
    ]),
  );
};

const keyMaps = layouts.map(toKeyMap);

const rotateEveryMs = 3000;

// the modifier's name on a chip as wide as the longest name, so the sentence around it
// never reflows: every name sits in the same grid cell, and only the current one shows
function ModifierChip({ modifier }: { modifier: string }) {
  return (
    <span className="roboto-mono mr-0.5 inline-grid rounded bg-neutral-100 px-1 text-center align-baseline text-sm font-semibold text-neutral-900 outline outline-neutral-300">
      {Object.entries(modifierNames).map(([symbol, name]) => (
        <span
          // a new key when it becomes the current one, so its fade plays again
          key={symbol === modifier ? `${symbol}-current` : symbol}
          aria-hidden={symbol !== modifier}
          className={`col-start-1 row-start-1 ${symbol === modifier ? "animate-[fade-in_400ms_ease-out]" : "invisible"}`}
        >
          {name}
        </span>
      ))}
    </span>
  );
}

// the home row with a layout that changes every few seconds, and what tapping or holding F does
export function HomeRowerKeyJobs() {
  const [layoutIndex, setLayoutIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // rotate only while on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const interval = window.setInterval(
      () => setLayoutIndex((index) => (index + 1) % keyMaps.length),
      rotateEveryMs,
    );
    return () => window.clearInterval(interval);
  }, [isVisible]);

  const keyMap = keyMaps[layoutIndex];
  const heldModifier = keyMap.f;

  const jobs = [
    {
      action: "Tap",
      state: "down" as const,
      result: "f",
      text: <>A quick press types the letter, as always.</>,
    },
    {
      action: "Hold",
      state: "hold" as const,
      result: heldModifier,
      text: (
        <>
          Keep it down and it becomes <ModifierChip modifier={heldModifier} />{" "}
          and ready for a shortcut.
        </>
      ),
    },
  ];

  return (
    <div ref={containerRef} className="gap-md flex flex-col">
      <HomeRowerKeycaps keys={homeRow} modifiers={keyMap} />
      <ul className="gap-md grid grid-cols-2">
        {jobs.map((job) => (
          <li
            key={job.action}
            className="gap-md p-lg flex flex-col items-center bg-white text-center"
          >
            <h5 className="text-neutral-500">{job.action}</h5>
            <div className="gap-md flex items-center">
              <HomeRowerKeycaps
                keys={["f"]}
                states={{ f: job.state }}
                modifiers={keyMap}
                className="w-16 md:w-20"
              />
              <span aria-hidden="true" className="text-neutral-400">
                →
              </span>
              <span
                key={job.result}
                className="flex h-16 w-16 animate-[fade-in_400ms_ease-out] items-center justify-center text-4xl md:h-20 md:w-20 md:text-5xl"
              >
                {job.result}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-600">
              {job.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
