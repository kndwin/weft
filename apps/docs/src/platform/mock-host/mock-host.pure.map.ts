import { Match } from "effect"
import type { MapMockNodeToTextInput, MapTuiBoxToCssInput, MapTuiTextToCssInput } from "./mock-host.schema.ts"

const cell = { x: "ch", y: "em" } as const
const rowHeight = 1.2

const round = (n: number) => Math.round(n * 1000) / 1000

const sizeOf = (value: unknown, axis: "x" | "y") =>
  Match.value(value).pipe(
    Match.when(
      Match.number,
      (n) =>
        `${Match.value(axis).pipe(
          Match.when("x", () => n),
          Match.orElse(() => round(n * rowHeight))
        )}${cell[axis]}`
    ),
    Match.when(Match.string, (s) => s),
    Match.orElse(() => undefined)
  )

const numberOf = (value: unknown) =>
  Match.value(value).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => 0)
  )

const sides = [
  ["Top", "y"],
  ["Right", "x"],
  ["Bottom", "y"],
  ["Left", "x"]
] as const

export const mapTuiBoxToCss = ({ style }: MapTuiBoxToCssInput): string => {
  const bordered = style["border"] === true
  const borderColor = Match.value(style["borderColor"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => "currentColor")
  )
  const gap = numberOf(style["gap"])
  const entries: ReadonlyArray<string | undefined> = [
    "display:flex",
    "box-sizing:border-box",
    "position:relative",
    `flex-direction:${Match.value(style["flexDirection"]).pipe(
      Match.when("row", () => "row"),
      Match.orElse(() => "column")
    )}`,
    ...["alignItems", "alignSelf", "justifyContent", "flexWrap"].map((key) =>
      Match.value(style[key]).pipe(
        Match.when(Match.string, (v) => `${key.replaceAll(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}:${v}`),
        Match.orElse(() => undefined)
      )
    ),
    ...["flexGrow", "flexShrink"].map((key) =>
      Match.value(style[key]).pipe(
        Match.when(Match.number, (v) => `${key.replaceAll(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}:${v}`),
        Match.orElse(() => undefined)
      )
    ),
    `column-gap:${gap}ch`,
    `row-gap:${round(gap * rowHeight)}em`,
    ...[
      ["width", "x"],
      ["minWidth", "x"],
      ["maxWidth", "x"],
      ["height", "y"],
      ["minHeight", "y"],
      ["maxHeight", "y"]
    ].map(([key, axis]) =>
      Match.value(sizeOf(style[key!], axis as "x" | "y")).pipe(
        Match.when(undefined, () => undefined),
        Match.orElse((v) => `${key!.replaceAll(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}:${v}`)
      )
    ),
    ...sides.map(([side, axis]) => {
      const padding = numberOf(style[`padding${side}`] ?? style["padding"])
      const border = Match.value(bordered).pipe(
        Match.when(true, () => 0.5),
        Match.orElse(() => 0)
      )
      const unit = Match.value(axis).pipe(
        Match.when("x", () => 1),
        Match.orElse(() => rowHeight)
      )
      return `padding-${side.toLowerCase()}:calc(${round((padding + border) * unit)}${cell[axis]} - ${Match.value(
        bordered
      ).pipe(
        Match.when(true, () => "1px"),
        Match.orElse(() => "0px")
      )})`
    }),
    ...sides.map(([side, axis]) =>
      Match.value(sizeOf(style[`margin${side}`], axis)).pipe(
        Match.when(undefined, () => undefined),
        Match.orElse((v) => `margin-${side.toLowerCase()}:${v}`)
      )
    ),
    Match.value(style["backgroundColor"]).pipe(
      Match.when(Match.string, (c) => `background:${c}`),
      Match.orElse(() => undefined)
    ),
    ...Match.value(bordered).pipe(
      Match.when(true, () => [
        `border:1px solid ${borderColor}`,
        "outline-offset:0",
        `margin:${round(0.5 * rowHeight)}em 0.5ch`,
        `border-radius:${Match.value(style["borderStyle"]).pipe(
          Match.when("rounded", () => "0.5em"),
          Match.orElse(() => "0")
        )}`
      ]),
      Match.orElse(() => [])
    ),
    Match.value(style["visible"]).pipe(
      Match.when(false, () => "display:none"),
      Match.orElse(() => undefined)
    )
  ]
  return entries.filter((entry) => entry !== undefined).join(";")
}

const has = (mask: unknown, bit: number) => (numberOf(mask) & bit) === bit

export const mapTuiTextToCss = ({ style, background }: MapTuiTextToCssInput): string => {
  const ownFg = Match.value(style["fg"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => "currentColor")
  )
  const ownBg = Match.value(style["bg"] ?? style["backgroundColor"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => undefined)
  )
  const inverse = has(style["attributes"], 32)
  const fg = Match.value(inverse).pipe(
    Match.when(true, () => ownBg ?? background),
    Match.orElse(() => ownFg)
  )
  const bg = Match.value(inverse).pipe(
    Match.when(true, () => ownFg),
    Match.orElse(() => ownBg)
  )
  return [
    "white-space:pre-wrap",
    "overflow-wrap:anywhere",
    `min-height:${rowHeight}em`,
    `color:${Match.value(has(style["attributes"], 2)).pipe(
      Match.when(true, () => `color-mix(in srgb, ${fg} 50%, ${bg ?? background})`),
      Match.orElse(() => fg)
    )}`,
    ...Match.value(bg).pipe(
      Match.when(undefined, () => []),
      Match.orElse((c) => [`background:${c}`])
    ),
    ...Match.value(has(style["attributes"], 1)).pipe(
      Match.when(true, () => ["font-weight:700"]),
      Match.orElse(() => [])
    ),
    ...Match.value(has(style["attributes"], 4)).pipe(
      Match.when(true, () => ["font-style:italic"]),
      Match.orElse(() => [])
    ),
    ...Match.value(has(style["attributes"], 8)).pipe(
      Match.when(true, () => ["text-decoration:underline"]),
      Match.orElse(() => [])
    )
  ].join(";")
}

export const mapMockNodeToText = ({ node }: MapMockNodeToTextInput): string =>
  Match.value(node).pipe(
    Match.when(Match.string, (text) => text),
    Match.orElse((element) => element.children.map((child) => mapMockNodeToText({ node: child })).join(" "))
  )
