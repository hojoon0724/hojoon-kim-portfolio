import type { CSSProperties } from "react";
import {
  KeySpec,
  KeyState,
  LayerNumber,
  homeRowModifiers,
  layerKeys,
  layerRemaps,
} from "./homerower-demo-script";

// ---------- the app's key cap, in CSS ----------
// every size is a fraction of the key unit, as in the app's KeyCap.swift, so the keyboard
// scales as one piece. --u is one key unit: the keyboard's width over 14.5.

export const unit = (fraction: number) => `calc(var(--u) * ${fraction})`;

// colors from the app: LayerColor.swift, and the tutorial's blue and orange for presses
export const colors = {
  plainKey: "#ffffff",
  // Layer 0's gray (white 0.72) at 30%, the fill of keys that do nothing special
  layer0Fill: "rgb(184 184 184 / 0.3)",
  layer0: "rgb(184 184 184)",
  border: "rgb(0 0 0 / 0.175)",
  primary: "rgb(0 0 0 / 0.85)",
  secondary: "rgb(0 0 0 / 0.5)",
  tertiary: "rgb(0 0 0 / 0.26)",
  pressed: "#007aff",
  held: "#ff9500",
};

export const layerColors: Record<1 | 2 | 3, { color: string; fill: string }> = {
  1: { color: "#61bb46", fill: "#61bb46" },
  2: { color: "#c78800", fill: "#fdb827" },
  // red rather than the app's orange, so the numbers layer doesn't look like a hold
  3: { color: "#ff3b30", fill: "#ff3b30" },
};

const withAlpha = (hex: string, alpha: number) =>
  `color-mix(in srgb, ${hex} ${alpha * 100}%, transparent)`;

// SF Symbols' square.2.layers.3d.top.filled, roughly: a filled layer over an outlined one
function LayersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-[1em] w-[1em]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="M2 10.2 8 13.5l6-3.3" />
      <path d="M8 2.5 14 5.8 8 9.1 2 5.8Z" fill="currentColor" />
    </svg>
  );
}

// one key, drawn as the app draws it. sized by --u, which its container sets
export function HomeRowerKeycap({
  spec,
  state,
  layer = 0,
  modifiers = homeRowModifiers,
}: {
  spec: KeySpec;
  state?: KeyState;
  layer?: LayerNumber;
  // what each key holds, if not the Default layout's
  modifiers?: Record<string, string>;
}) {
  const remap = layer !== 0 ? layerRemaps[layer][spec.id] : undefined;
  const modifier = modifiers[spec.id];
  const layerKey = layerKeys[spec.id];
  const isHeldLayerKey = state === "layer";

  // on Layer 0, plain keys take the gray fill and changed keys (holds, layer keys) stay white.
  // on another layer, remapped keys wear its color and the rest are Layer 0's, faded
  const isRemapped = Boolean(remap) && !isHeldLayerKey;
  const layerColor = isRemapped ? layerColors[layer as 1 | 3] : null;
  const isChanged = Boolean(modifier || layerKey);

  let background = isChanged ? colors.plainKey : colors.layer0Fill;
  let border = layerKey ? layerColors[layerKey].color : colors.border;
  let labelColor = spec.isFixed
    ? colors.tertiary
    : isChanged
      ? colors.primary
      : colors.secondary;

  if (layerColor) {
    background = withAlpha(layerColor.fill, 0.3);
    border = layerColor.color;
    labelColor = layerColor.color;
  }

  // a key going down gets the tutorial's blue; once it's a hold, orange.
  // a held layer key keeps its background, and only its border takes the color
  const pressColor =
    state === "down" ? colors.pressed : state ? colors.held : null;
  const pressFill =
    state === "down"
      ? withAlpha(colors.pressed, 0.15)
      : state === "hold"
        ? withAlpha(colors.held, 0.3)
        : null;

  const isFaded = layer !== 0 && !isRemapped && !isHeldLayerKey;

  const style: CSSProperties = {
    borderRadius: unit(0.1),
    background: pressFill
      ? `linear-gradient(${pressFill}, ${pressFill}), ${background}`
      : background,
    boxShadow: `inset 0 0 0 ${
      pressColor
        ? `max(2px, ${unit(state === "down" ? 0.03 : 0.042)}) ${pressColor}`
        : `max(1px, ${unit(0.012)}) ${border}`
    }`,
    color: labelColor,
    opacity: isFaded ? 0.5 : 1,
    transform: state ? "scale(0.9)" : "none",
  };

  const label = isRemapped ? remap : spec.label;
  const isLongLabel = (label?.length ?? 0) > 2;
  const hasSublabel = !isRemapped && Boolean(layerKey || modifier);

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center leading-none transition-[transform,box-shadow,background] duration-80 ease-out"
      style={{ ...style, gap: hasSublabel ? unit(0.1) : 0 }}
    >
      <span
        className="flex items-center"
        style={{
          fontSize: unit(isLongLabel ? 0.2 : 0.3),
          fontWeight: 500,
          paddingInline: unit(0.08),
        }}
      >
        {label}
      </span>
      {!isRemapped && layerKey && (
        <span
          className="flex items-center"
          style={{
            gap: unit(0.04),
            fontSize: unit(0.24),
            fontWeight: 600,
            color: layerColors[layerKey].color,
          }}
        >
          <LayersIcon />
          {layerKey}
        </span>
      )}
      {!isRemapped && modifier && (
        <span
          style={{
            fontSize: unit(0.3),
            fontWeight: 600,
            color: colors.layer0,
          }}
          key={modifier}
          className="animate-[fade-in_400ms_ease-out]"
        >
          {modifier}
        </span>
      )}
    </div>
  );
}

// a row of keys, one unit each, scaled to the row's width
export function HomeRowerKeycaps({
  keys,
  states = {},
  modifiers,
  className = "",
}: {
  keys: string[];
  states?: Record<string, KeyState>;
  modifiers?: Record<string, string>;
  className?: string;
}) {
  return (
    <div className={`roboto-default @container w-full ${className}`}>
      <div
        className="flex"
        style={{ ["--u" as string]: `calc(100cqw / ${keys.length})` }}
      >
        {keys.map((key) => (
          <div
            key={key}
            className="shrink-0"
            style={{ width: unit(1), height: unit(1), padding: unit(0.05) }}
          >
            <HomeRowerKeycap
              spec={{ id: key, label: key }}
              state={states[key]}
              modifiers={modifiers}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
