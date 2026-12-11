"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  DemoFrame,
  KeySpec,
  demoFrames,
  keyboardRowWidth,
  keyboardRows,
} from "./homerower-demo-script";
import { HomeRowerMailWindow } from "./HomeRowerMailWindow";
import { HomeRowerKeycap, colors, layerColors, unit } from "./HomeRowerKeycap";

// the keyboard, as the app draws it: rows of slots, each a key or a stack of half-height keys
function Keyboard({ frame }: { frame: DemoFrame }) {
  return (
    <div className="roboto-default @container w-full">
      <div
        className="flex flex-col"
        style={{ ["--u" as string]: `calc(100cqw / ${keyboardRowWidth})` }}
      >
        {keyboardRows.map((row, rowIndex) => {
          // group ↑ with ↓, so they share one slot
          const slots: KeySpec[][] = [];
          let stack: KeySpec[] = [];
          for (const spec of row) {
            stack.push(spec);
            if (!spec.stacksOnNext) {
              slots.push(stack);
              stack = [];
            }
          }

          return (
            <div key={rowIndex} className="flex" style={{ height: unit(1) }}>
              {slots.map((slot) => (
                <div
                  key={slot[0].id}
                  className="flex flex-col justify-end"
                  style={{ width: unit(slot[0].width ?? 1) }}
                >
                  {slot.map((spec) => (
                    <div
                      key={spec.id}
                      style={{
                        height: unit(spec.isHalfHeight ? 0.5 : 1),
                        padding: unit(0.05),
                      }}
                    >
                      <HomeRowerKeycap
                        spec={spec}
                        state={frame.keys[spec.id]}
                        layer={frame.layer}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Legend() {
  const items = [
    { label: "Tap", color: colors.pressed },
    { label: "Hold", color: colors.held },
    { label: "Arrows layer", color: layerColors[1].color },
    { label: "Numbers layer", color: layerColors[3].color },
  ];
  return (
    <ul className="roboto-default gap-x-md gap-y-xs flex flex-wrap justify-center text-xs text-neutral-500">
      {items.map((item) => (
        <li key={item.label} className="gap-xs flex items-center">
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: item.color }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

// the frame shown when motion is reduced: the last, with every edit made
const stillFrameIndex = demoFrames.length - 1;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// a looping run of HomeRower in use: an email being written and edited above, the keyboard below
// startDelayMs: how long to wait the first time it comes into view, so it can finish appearing.
// after that, it picks up again as soon as it's back on screen
export function HomeRowerDemo({
  className = "",
  startDelayMs = 0,
}: {
  className?: string;
  startDelayMs?: number;
}) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  // play only while on screen, and not at all when motion is reduced
  useEffect(() => {
    if (prefersReducedMotion) return;

    let startTimeout: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(startTimeout);
        if (!entry.isIntersecting) return setIsPlaying(false);
        if (hasStartedRef.current) return setIsPlaying(true);
        startTimeout = window.setTimeout(() => {
          hasStartedRef.current = true;
          setIsPlaying(true);
        }, startDelayMs);
      },
      { threshold: 0.2 },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => {
      window.clearTimeout(startTimeout);
      observer.disconnect();
    };
  }, [prefersReducedMotion, startDelayMs]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timeout = window.setTimeout(
      () => setFrameIndex((index) => (index + 1) % demoFrames.length),
      demoFrames[frameIndex].duration,
    );
    return () => window.clearTimeout(timeout);
  }, [frameIndex, isPlaying, prefersReducedMotion]);

  const frame = demoFrames[prefersReducedMotion ? stillFrameIndex : frameIndex];

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      <p className="sr-only">
        An animation of HomeRower writing an email. Holding A or ; for Shift
        types capital letters, and holding C for the numbers layer types a
        number. Holding G for the arrows layer, with A for Shift and D for
        Option, selects a phrase word by word, and holding J for Command copies
        it. Holding ; for Shift and tapping Tab goes back to the subject line,
        where it&apos;s pasted. Tab returns to the message, where a typo is
        selected and fixed.
      </p>
      <div aria-hidden="true" className="gap-md flex flex-col">
        <HomeRowerMailWindow editor={frame} recipient="Sam Lee" />
        <Keyboard frame={frame} />
        <Legend />
      </div>
    </div>
  );
}
