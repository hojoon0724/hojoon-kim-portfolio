"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// a cursor comes in, clicks F in the settings window, and the key's popover opens under it,
// as a macOS popover does. it plays once each time it comes into view, and stays open.

// the settings window image, and where F is in it, in its pixels
const windowImage = { width: 1120, height: 992 };
const fKey = { left: 391, top: 728, width: 62, height: 62 };
// the key's popover content, at the same scale as the window
const cardImage = { width: 444, height: 496 };
// a macOS popover's arrow, at the same scale
const arrow = { width: 36, height: 18 };
// the space between the key and the arrow's tip
const arrowGap = 4;

const percentOfWidth = (pixels: number) =>
  `${(pixels / windowImage.width) * 100}%`;
const percentOfHeight = (pixels: number) =>
  `${(pixels / windowImage.height) * 100}%`;

const fKeyCenter = {
  x: fKey.left + fKey.width / 2,
  y: fKey.top + fKey.height / 2,
};

// how far the popover reaches below the window, as a share of the window's width:
// padding below the window keeps that space, so it doesn't cover what comes next
const overhang =
  (fKey.top +
    fKey.height +
    arrowGap +
    arrow.height +
    cardImage.height -
    windowImage.height) /
  windowImage.width;

type Phase = "idle" | "moving" | "pressing" | "open";

// how long each step lasts before the next. open is the last: it stays
const phaseDurations: Record<Exclude<Phase, "open">, number> = {
  idle: 500,
  moving: 1000,
  pressing: 180,
};

const nextPhase: Record<Exclude<Phase, "open">, Phase> = {
  idle: "moving",
  moving: "pressing",
  pressing: "open",
};

// where the cursor starts: off to the lower right of the window
const cursorStart = {
  x: windowImage.width * 0.92,
  y: windowImage.height * 1.05,
};

// the macOS arrow pointer: black with a white outline, its tip at the top left
function Cursor() {
  return (
    <svg viewBox="0 0 16 24" className="h-full w-full overflow-visible">
      <path
        d="M1 1v18.5l4.6-4.4 3 6.9 3.2-1.4-3-6.8h6.4Z"
        fill="#000"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function HomeRowerKeyAssignDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );

  // play when it comes into view. leaving view resets it, so it plays again on the way back
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setPhase("idle");
      },
      { threshold: 0.3 },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion || phase === "open") return;
    const timeout = window.setTimeout(
      () => setPhase(nextPhase[phase]),
      phaseDurations[phase],
    );
    return () => window.clearTimeout(timeout);
  }, [phase, isVisible, prefersReducedMotion]);

  // with reduced motion, the popover is simply open, with no cursor
  const shownPhase: Phase = prefersReducedMotion ? "open" : phase;

  const isCursorOnKey = shownPhase !== "idle";
  const isCursorShown = !prefersReducedMotion && shownPhase !== "idle";
  const isKeySelected = ["pressing", "open"].includes(shownPhase);
  const isPopoverOpen = shownPhase === "open";

  const cursorPosition = isCursorOnKey ? fKeyCenter : cursorStart;

  const cursorStyle: CSSProperties = {
    left: percentOfWidth(cursorPosition.x),
    top: percentOfHeight(cursorPosition.y),
    width: percentOfWidth(30),
    aspectRatio: "16 / 24",
    opacity: isCursorShown ? 1 : 0,
    transform: shownPhase === "pressing" ? "scale(0.85)" : "scale(1)",
    transformOrigin: "top left",
    transitionProperty: "left, top, opacity, transform",
    transitionDuration:
      shownPhase === "pressing"
        ? "120ms"
        : `${phaseDurations.moving}ms, ${phaseDurations.moving}ms, 300ms, 120ms`,
    transitionTimingFunction: "cubic-bezier(0.45, 0, 0.2, 1)",
  };

  // a macOS popover springs out from its arrow's tip and fades away in place
  const popoverStyle: CSSProperties = {
    left: percentOfWidth(fKeyCenter.x - cardImage.width / 2),
    top: percentOfHeight(fKey.top + fKey.height + arrowGap),
    width: percentOfWidth(cardImage.width),
    opacity: isPopoverOpen ? 1 : 0,
    transform: isPopoverOpen ? "scale(1)" : "scale(0.9)",
    transformOrigin: "50% 0",
    transition: isPopoverOpen
      ? "opacity 160ms ease-out, transform 280ms cubic-bezier(0.2, 1.3, 0.4, 1)"
      : "opacity 180ms ease-in",
    filter:
      "drop-shadow(0 0 0.5px rgb(0 0 0 / 0.2)) drop-shadow(0 8px 20px rgb(0 0 0 / 0.16))",
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ paddingBottom: `${Math.max(0, overhang) * 100}%` }}
    >
      <div
        className="relative w-full"
        style={{ aspectRatio: `${windowImage.width} / ${windowImage.height}` }}
      >
        <Image
          src="/homerower/window-settings-key-map.png"
          alt="HomeRower's settings window, with a picture of the keyboard. Clicking F opens a popover to choose what F does when it's held: Shift, Control, Option or Command, or switching to a layer."
          width={windowImage.width}
          height={windowImage.height}
          sizes="(max-width: 64rem) 100vw, 40rem"
          className="h-auto w-full"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {/* F, selected while its popover is open */}
          <div
            className="absolute transition-[box-shadow,background-color] duration-150"
            style={{
              left: percentOfWidth(fKey.left),
              top: percentOfHeight(fKey.top),
              width: percentOfWidth(fKey.width),
              height: percentOfHeight(fKey.height),
              borderRadius: "12%",
              boxShadow: isKeySelected ? "inset 0 0 0 2px #007aff" : "none",
              backgroundColor:
                shownPhase === "pressing"
                  ? "rgb(0 122 255 / 0.15)"
                  : "transparent",
            }}
          />

          {/* the popover: its arrow, then the card, as one shape so the shadow wraps both */}
          <div className="absolute z-10 flex flex-col" style={popoverStyle}>
            <div
              className="mx-auto bg-white"
              style={{
                width: `${(arrow.width / cardImage.width) * 100}%`,
                aspectRatio: `${arrow.width} / ${arrow.height}`,
                clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
                // the card image has a clear 2px edge: overlap it so they meet
                marginBottom: `-${(3 / cardImage.width) * 100}%`,
              }}
            />
            <Image
              src="/homerower/card-key-assign.png"
              alt=""
              width={cardImage.width}
              height={cardImage.height}
              sizes="(max-width: 64rem) 40vw, 16rem"
              className="h-auto w-full"
            />
          </div>

          <div className="absolute z-20" style={cursorStyle}>
            <Cursor />
          </div>
        </div>
      </div>
    </div>
  );
}
