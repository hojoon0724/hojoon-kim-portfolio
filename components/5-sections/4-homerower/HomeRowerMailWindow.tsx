import type { ReactNode } from "react";
import type { EditorState } from "./homerower-demo-script";

// a macOS Mail compose window, drawing the demo's text, cursor and selection.
// the text's first line is the subject; the rest is the message

const theme = {
  text: "rgb(0 0 0 / 0.85)",
  label: "rgb(0 0 0 / 0.45)",
  separator: "rgb(0 0 0 / 0.1)",
  toolbar: "#ffffff",
  selection: "#b3d7ff",
  cursor: "#007aff",
  recipient: "#007aff",
  icon: "rgb(0 0 0 / 0.7)",
  send: "#007aff",
};

// macOS's window buttons: 12px circles, 8px apart, each with a slightly darker rim
const trafficLights = [
  { fill: "#ff5f57", rim: "#e0443e" },
  { fill: "#febc2e", rim: "#dea123" },
  { fill: "#28c840", rim: "#1aab29" },
];

function TrafficLights() {
  return (
    <div className="flex shrink-0 gap-[0.6em]">
      {trafficLights.map(({ fill, rim }) => (
        <span
          key={fill}
          className="h-[0.92em] w-[0.92em] rounded-full"
          style={{ background: fill, boxShadow: `inset 0 0 0 0.5px ${rim}` }}
        />
      ))}
    </div>
  );
}

// toolbar icons: Lucide's (ISC), in public/homerower/icons. drawn as a mask so they take the
// text color
function Icon({ name, size = "1.2em" }: { name: string; size?: string }) {
  const url = `url(/homerower/icons/${name}.svg)`;
  return (
    <span
      className="block bg-current"
      style={{
        width: size,
        height: size,
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}

const toolbarIcons = [
  { label: "Attach", name: "paperclip" },
  { label: "Format", name: "a-large-small" },
  { label: "Photos", name: "image" },
];

// macOS 26's toolbar: the tools grouped in one glass capsule, then the blue send button
function Toolbar() {
  const glass =
    "bg-white/80 shadow-[0_1px_4px_rgb(0_0_0/0.12),inset_0_0_0_0.5px_rgb(0_0_0/0.08)]";
  return (
    <div className="ml-auto flex shrink-0 items-center gap-[0.6em]">
      <div
        className={`flex h-[2.3em] items-center rounded-full px-[0.4em] ${glass}`}
        style={{ color: theme.icon }}
      >
        {toolbarIcons.map(({ label, name }) => (
          <span
            key={label}
            className="flex h-[1.85em] w-[2.3em] items-center justify-center"
          >
            <Icon name={name} />
          </span>
        ))}
      </div>
      {/* send: a paper plane on a blue circle */}
      <span
        className="flex h-[2.3em] w-[2.3em] items-center justify-center rounded-full text-white shadow-[0_1px_4px_rgb(0_0_0/0.15)]"
        style={{ background: theme.send }}
      >
        <Icon name="send" size="1.1em" />
      </span>
    </div>
  );
}

// one line of the draft: its text, any selection on it, and the cursor where it sits
function Line({
  text,
  start,
  selection,
}: {
  text: string;
  start: number;
  selection: { from: number; to: number; caret: number };
}) {
  const end = start + text.length;
  const from = Math.max(selection.from, start) - start;
  const to = Math.min(selection.to, end) - start;
  const hasSelection = selection.from !== selection.to;
  const isSelectedHere = hasSelection && from < to;
  const caretColumn =
    !hasSelection && selection.caret >= start && selection.caret <= end
      ? selection.caret - start
      : null;

  const caret = (
    <span className="relative inline-block w-0 align-top">
      <span
        className="absolute top-0 left-0 h-[1.45em] w-[2px] animate-[caret-blink_1s_infinite] rounded-full"
        style={{ background: theme.cursor }}
      />
    </span>
  );

  let pieces: ReactNode;
  if (isSelectedHere) {
    pieces = (
      <>
        {text.slice(0, from)}
        <span style={{ background: theme.selection }}>
          {text.slice(from, to)}
        </span>
        {text.slice(to)}
      </>
    );
  } else if (caretColumn !== null) {
    pieces = (
      <>
        {text.slice(0, caretColumn)}
        {caret}
        {text.slice(caretColumn)}
      </>
    );
  } else {
    pieces = text;
  }

  // an empty line still takes a line's height
  return <div className="min-h-[1.45em] whitespace-pre-wrap">{pieces}</div>;
}

export function HomeRowerMailWindow({
  editor,
  recipient,
}: {
  editor: EditorState;
  recipient: string;
}) {
  const lines = editor.text.split("\n");
  const lineStarts: number[] = [];
  let offset = 0;
  for (const line of lines) {
    lineStarts.push(offset);
    offset += line.length + 1;
  }

  const { anchor, caret } = editor.selection;
  const selection = {
    from: Math.min(anchor, caret),
    to: Math.max(anchor, caret),
    caret,
  };

  const [subject, ...message] = lines;

  return (
    <div
      className="roboto-default @container overflow-hidden rounded-xl bg-white text-left shadow-[0_12px_40px_rgb(0_0_0/0.14),0_0_0_0.5px_rgb(0_0_0/0.12)]"
      style={{ color: theme.text }}
    >
      {/* everything is sized in em from the window's text size, so the window scales as one piece.
          the ratios are macOS's, against its 13pt text */}
      <div className="text-[clamp(0.75rem,2.4cqw,1rem)] leading-[1.45]">
        {/* toolbar: window buttons, the subject as the title, then the tools and send on the right */}
        <div
          className="flex h-[4em] items-center gap-[1.1em] px-[1.1em]"
          style={{ background: theme.toolbar }}
        >
          <TrafficLights />
          <span className="min-w-0 truncate font-semibold">
            {subject || "New Message"}
          </span>
          <Toolbar />
        </div>

        {/* the header fields */}
        <div
          className="flex gap-[0.4em] px-[1.1em] py-[0.5em]"
          style={{
            borderTop: `1px solid ${theme.separator}`,
            borderBottom: `1px solid ${theme.separator}`,
          }}
        >
          <span style={{ color: theme.label }}>To:</span>
          <span style={{ color: theme.recipient }}>{recipient}</span>
        </div>
        <div
          className="flex gap-[0.4em] px-[1.1em] py-[0.5em]"
          style={{ borderBottom: `1px solid ${theme.separator}` }}
        >
          <span className="shrink-0" style={{ color: theme.label }}>
            Subject:
          </span>
          <div className="min-w-0 flex-1">
            <Line text={subject} start={0} selection={selection} />
          </div>
        </div>

        {/* the message: tall enough for the finished draft, so the window never changes size */}
        <div className="min-h-[9.5em] px-[1.1em] py-[0.9em]">
          {message.map((line, index) => (
            <Line
              key={index}
              text={line}
              start={lineStarts[index + 1]}
              selection={selection}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
