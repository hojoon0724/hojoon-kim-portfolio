// the hero demo for HomeRower: a scripted run of key presses writing an email. the key map is
// the app's Default layout. the script is built once, as a list of frames to step through.

export type LayerNumber = 0 | 1 | 3;

// down: pressed, not decided yet (a tap, or a hold that hasn't passed the threshold).
// hold: held past the threshold, acting as a modifier. layer: held, switching the layer.
export type KeyState = "down" | "hold" | "layer";

// a selection runs from anchor to caret, as offsets into the text. equal, it's a plain cursor
interface Selection {
  anchor: number;
  caret: number;
}

export interface EditorState {
  text: string;
  selection: Selection;
}

export interface DemoFrame extends EditorState {
  duration: number;
  keys: Record<string, KeyState>;
  layer: LayerNumber;
}

// ---------- keyboard ----------

export interface KeySpec {
  id: string;
  label: string;
  // width in key units: a letter key is 1, and every row is 14.5
  width?: number;
  // keys HomeRower can't change (⇥, ⇧, space…), drawn with a fainter label
  isFixed?: boolean;
  // drawn half height: on its own at the bottom of its slot (← →), or stacked on the next key (↑ over ↓)
  isHalfHeight?: boolean;
  stacksOnNext?: boolean;
}

const letters = (keys: string) =>
  keys.split("").map((key) => ({ id: key, label: key }));

export const keyboardRowWidth = 14.5;

// the app's ANSI MacBook layout
export const keyboardRows: KeySpec[][] = [
  [
    ...letters("`1234567890-="),
    { id: "delete", label: "⌫", width: 1.5, isFixed: true },
  ],
  [
    { id: "tab", label: "⇥", width: 1.5, isFixed: true },
    ...letters("qwertyuiop[]\\"),
  ],
  [
    { id: "caps", label: "⇪", width: 1.75, isFixed: true },
    ...letters("asdfghjkl;'"),
    { id: "return", label: "↩", width: 1.75, isFixed: true },
  ],
  [
    { id: "left-shift", label: "⇧", width: 2.25, isFixed: true },
    ...letters("zxcvbnm,./"),
    { id: "right-shift", label: "⇧", width: 2.25, isFixed: true },
  ],
  [
    { id: "fn", label: "fn", isFixed: true },
    { id: "left-control", label: "⌃", isFixed: true },
    { id: "left-option", label: "⌥", isFixed: true },
    { id: "left-command", label: "⌘", width: 1.25, isFixed: true },
    { id: "space", label: "", width: 5, isFixed: true },
    { id: "right-command", label: "⌘", width: 1.25, isFixed: true },
    { id: "right-option", label: "⌥", isFixed: true },
    // arrows in an upside-down T, as on a MacBook Pro
    { id: "left", label: "←", isFixed: true, isHalfHeight: true },
    {
      id: "up",
      label: "↑",
      isFixed: true,
      isHalfHeight: true,
      stacksOnNext: true,
    },
    { id: "down", label: "↓", isFixed: true, isHalfHeight: true },
    { id: "right", label: "→", isFixed: true, isHalfHeight: true },
  ],
];

// the Default layout's home row: what each key becomes when held
export const homeRowModifiers: Record<string, string> = {
  a: "⇧",
  s: "⌃",
  d: "⌥",
  f: "⌘",
  j: "⌘",
  k: "⌥",
  l: "⌃",
  ";": "⇧",
};

// keys that switch layers when held, and which layer
export const layerKeys: Record<string, 1 | 2 | 3> = {
  g: 1,
  h: 2,
  c: 3,
  "'": 3,
};

// what keys send on each layer the demo uses
export const layerRemaps: Record<1 | 3, Record<string, string>> = {
  1: {
    i: "↑",
    j: "←",
    k: "↓",
    l: "→",
    h: "⌘←",
    ";": "⌘→",
    u: "⇧⌘[",
    o: "⇧⌘]",
  },
  3: {
    u: "7",
    i: "8",
    o: "9",
    j: "4",
    k: "5",
    l: "6",
    m: "1",
    ",": "2",
    ".": "3",
    n: "0",
    y: "-",
    h: "+",
    ";": "*",
    p: "/",
    "/": ".",
    q: "<",
    w: ">",
    e: "(",
    r: ")",
    a: "[",
    s: "]",
    d: "{",
    f: "}",
    z: "#",
    x: "$",
    c: "%",
    v: "&",
  },
};

// ---------- editing, as macOS text fields do it ----------

const isWordCharacter = (character: string) => /[A-Za-z0-9_]/.test(character);

const lineStarts = (text: string) => {
  const starts = [0];
  for (let index = 0; index < text.length; index++) {
    if (text[index] === "\n") starts.push(index + 1);
  }
  return starts;
};

const position = (text: string, offset: number) => {
  const starts = lineStarts(text);
  let line = starts.length - 1;
  while (starts[line] > offset) line--;
  return { line, column: offset - starts[line] };
};

const lineRange = (text: string, line: number) => {
  const starts = lineStarts(text);
  const start = starts[line];
  const end = line + 1 < starts.length ? starts[line + 1] - 1 : text.length;
  return { start, end };
};

const ordered = ({ anchor, caret }: Selection) =>
  [Math.min(anchor, caret), Math.max(anchor, caret)] as const;

const cursorAt = (offset: number): Selection => ({
  anchor: offset,
  caret: offset,
});

// moves the cursor; with extend, the selection grows instead of collapsing
const moveCursor =
  (move: (text: string, offset: number) => number, extend = false) =>
  ({ text, selection }: EditorState): EditorState => {
    const caret = move(text, selection.caret);
    return {
      text,
      selection: extend ? { ...selection, caret } : cursorAt(caret),
    };
  };

// ↓: the same column on the next line, or the end of the text from the last line
const lineDown = (text: string, offset: number) => {
  const { line, column } = position(text, offset);
  if (line === lineStarts(text).length - 1) return text.length;
  const { start, end } = lineRange(text, line + 1);
  return Math.min(start + column, end);
};

const characterLeft = (_text: string, offset: number) =>
  Math.max(offset - 1, 0);

// ⌥→: on to the end of the next word
const wordRight = (text: string, offset: number) => {
  let next = offset;
  while (next < text.length && !isWordCharacter(text[next])) next++;
  while (next < text.length && isWordCharacter(text[next])) next++;
  return next;
};

// ⌥←: back to the start of the previous word
const wordLeft = (text: string, offset: number) => {
  let previous = offset;
  while (previous > 0 && !isWordCharacter(text[previous - 1])) previous--;
  while (previous > 0 && isWordCharacter(text[previous - 1])) previous--;
  return previous;
};

// →: one character on, or with a selection, to its end
const arrowRight = ({ text, selection }: EditorState): EditorState => {
  const [start, end] = ordered(selection);
  return {
    text,
    selection: cursorAt(start === end ? Math.min(end + 1, text.length) : end),
  };
};

// ⇧⇥ from the message: into the subject field, which selects all of it, as Mail does
const toSubject = ({ text }: EditorState): EditorState => ({
  text,
  selection: { anchor: 0, caret: lineRange(text, 0).end },
});

// ⇥ from the subject: into the message, at its start
const toMessage = ({ text }: EditorState): EditorState => ({
  text,
  selection: cursorAt(lineRange(text, 1).start),
});

const selectedText = ({ text, selection }: EditorState) => {
  const [start, end] = ordered(selection);
  return text.slice(start, end);
};

// typing: replaces the selection, leaving the cursor after what was typed
const insert =
  (inserted: string) =>
  ({ text, selection }: EditorState): EditorState => {
    const [start, end] = ordered(selection);
    return {
      text: text.slice(0, start) + inserted + text.slice(end),
      selection: cursorAt(start + inserted.length),
    };
  };

// ---------- script ----------

const timing = {
  // a typing tap: down, then the gap before the next key
  typeDown: 75,
  typeUp: 45,
  // a deliberate tap, as part of a shortcut or a move
  tapDown: 120,
  tapUp: 200,
  // the same key again, as when stepping word by word: quicker after the first
  repeatDown: 90,
  repeatUp: 110,
  // a key held past the threshold: blue while deciding, then its hold color
  deciding: 220,
  afterHold: 280,
  release: 240,
  // a capital mid-sentence: the hold still has to pass the threshold, but the letter and the
  // release follow at typing speed
  shiftSettle: 40,
  shiftRelease: 60,
};

class DemoScript {
  readonly frames: DemoFrame[] = [];
  private held: Record<string, KeyState> = {};
  private layer: LayerNumber = 0;
  private editor: EditorState;
  private clipboard = "";

  constructor(text: string, caret: number) {
    this.editor = { text, selection: cursorAt(caret) };
  }

  private push(duration: number, downKey?: string) {
    const keys = { ...this.held };
    if (downKey) keys[downKey] = "down";
    this.frames.push({
      duration,
      keys,
      layer: this.layer,
      ...this.editor,
    });
  }

  wait(duration: number) {
    this.push(duration);
    return this;
  }

  // a tap: the edit shows the moment the key goes down
  tap(
    key: string,
    edit?: (editor: EditorState) => EditorState,
    times = 1,
    downMs = timing.tapDown,
    upMs = timing.tapUp,
  ) {
    for (let count = 0; count < times; count++) {
      const isLast = count === times - 1;
      if (edit) this.editor = edit(this.editor);
      this.push(
        count === 0 ? downMs : Math.min(downMs, timing.repeatDown),
        key,
      );
      this.push(isLast ? upMs : Math.min(upMs, timing.repeatUp));
    }
    return this;
  }

  // typing: lowercase letters, spaces and punctuation, each its own key
  type(text: string) {
    for (const character of text) {
      const key = character === " " ? "space" : character;
      this.tap(key, insert(character), 1, timing.typeDown, timing.typeUp);
    }
    return this;
  }

  // a shifted character while typing: a home-row key held for ⇧, then the key, at typing speed
  typeShifted(shiftKey: string, key: string, character: string) {
    this.push(timing.deciding, shiftKey);
    this.held[shiftKey] = "hold";
    this.push(timing.shiftSettle);
    this.tap(key, insert(character), 1, timing.typeDown, timing.typeUp);
    delete this.held[shiftKey];
    this.push(timing.shiftRelease);
    return this;
  }

  // ⌘C and ⌘V, with a key held for ⌘
  copy() {
    this.clipboard = selectedText(this.editor);
    return this.tap("c");
  }

  paste() {
    return this.tap("v", insert(this.clipboard));
  }

  // held past the threshold: a modifier, or a layer switch for layer keys
  hold(key: string, layer?: 1 | 3) {
    this.push(timing.deciding, key);
    this.held[key] = layer ? "layer" : "hold";
    if (layer) this.layer = layer;
    this.push(timing.afterHold);
    return this;
  }

  release(...keys: string[]) {
    for (const key of keys) {
      if (this.held[key] === "layer") this.layer = 0;
      delete this.held[key];
    }
    this.push(timing.release);
    return this;
  }
}

// the draft: its first line is the subject, the rest the message
const demoStartText = `Lunch
Hi Sam,

Thanks for lucnh on Tuesday! Are you free next week?

Best,
Alex`;

const startCaret = demoStartText.indexOf("next week?") + "next week?".length;

function buildScript() {
  const down = moveCursor(lineDown);
  const left = moveCursor(characterLeft);
  const wordForward = moveCursor(wordRight);
  const selectWordBack = moveCursor(wordLeft, true);

  return (
    new DemoScript(demoStartText, startCaret)
      .wait(1000)
      // a sentence with capitals and a number: A and ; for ⇧, C for the numbers layer
      .type(" ")
      .typeShifted("a", "h", "H")
      .type("ow about ")
      .typeShifted(";", "t", "T")
      .type("hursday at ")
      .hold("c", 3)
      .tap("m", insert("1"))
      .release("c")
      .typeShifted("a", "/", "?")
      .wait(500)
      // select "Thursday at 1": G for the arrows, then A for ⇧ and D for ⌥, word by word
      .hold("g", 1)
      .tap("j", left)
      .hold("a")
      .hold("d")
      .tap("j", selectWordBack, 3)
      .release("d", "a", "g")
      // J for ⌘ (the other hand from C), then C to copy
      .hold("j")
      .copy()
      .release("j")
      .wait(300)
      // ; for ⇧ (the other hand from ⇥), then ⇥: back to the subject, all of it selected. → to its end
      .hold(";")
      .tap("tab", toSubject)
      .release(";")
      .hold("g", 1)
      .tap("l", arrowRight)
      .release("g")
      .type(" on ")
      // J for ⌘, then V to paste
      .hold("j")
      .paste()
      .release("j")
      .wait(600)
      // ⇥ to the message, down to the typo, and select it
      .tap("tab", toMessage)
      .hold("g", 1)
      .tap("k", down, 2)
      .hold("d")
      .tap("l", wordForward, 3)
      .hold("a")
      .tap("j", selectWordBack)
      .release("a", "d", "g")
      // and fix it
      .type("lunch")
      .wait(2800).frames
  );
}

export const demoFrames = buildScript();
