import { Match } from "effect"
import type { MapMockNodeToTextInput, MapTuiBoxToCssInput, MapTuiTextToCssInput } from "./mock-host.schema.ts"

const cell = { x: "ch", y: "em" } as const
const rowHeight = 1.2

const getRounded = ({ n }: { readonly n: number }) => Math.round(n * 1000) / 1000

const getSize = ({ value, axis }: { readonly value: unknown; readonly axis: "x" | "y" }) =>
  Match.value(value).pipe(
    Match.when(
      Match.number,
      (n) =>
        `${Match.value(axis).pipe(
          Match.when("x", () => n),
          Match.orElse(() => getRounded({ n: n * rowHeight }))
        )}${cell[axis]}`
    ),
    Match.when(Match.string, (s) => s),
    Match.orElse(() => undefined)
  )

const getNumber = ({ value }: { readonly value: unknown }) =>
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

const borderKeys = ["borderColor", "borderStyle", "focusedBorderColor", "customBorderChars"]

const getBorders = ({
  style
}: {
  readonly style: Readonly<Record<string, unknown>>
}): ReadonlyArray<(typeof sides)[number][0]> =>
  Match.value(style["border"]).pipe(
    Match.when(Array.isArray, (list: ReadonlyArray<unknown>) =>
      sides.map(([side]) => side).filter((side) => list.includes(side.toLowerCase()))
    ),
    Match.when(
      (border: unknown) => border === true || borderKeys.some((key) => style[key] !== undefined),
      () => sides.map(([side]) => side)
    ),
    Match.orElse(() => [])
  )

const getKebab = ({ key }: { readonly key: string }) => key.replaceAll(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)

const getBasis = ({ value, direction }: { readonly value: unknown; readonly direction: "row" | "column" }) =>
  Match.value(value).pipe(
    Match.when(0, () => "0"),
    Match.when(Match.number, () =>
      getSize({
        value,
        axis: Match.value(direction).pipe(
          Match.when("row", () => "x" as const),
          Match.orElse(() => "y" as const)
        )
      })
    ),
    Match.when(Match.string, (s) => s),
    Match.orElse(() => undefined)
  )

const mapTuiFlexToCss = ({
  style,
  direction
}: {
  readonly style: Readonly<Record<string, unknown>>
  readonly direction: "row" | "column"
}): ReadonlyArray<string | undefined> => [
  Match.value(style["flexGrow"]).pipe(
    Match.when(Match.number, (v) => `flex-grow:${v}`),
    Match.orElse(() => "flex-grow:0")
  ),
  `flex-shrink:${Match.value(style["flexShrink"]).pipe(
    Match.when(Match.number, (v) => v),
    Match.when(
      () => typeof style["width"] === "number" || typeof style["height"] === "number",
      () => 0
    ),
    Match.orElse(() => 1)
  )}`,
  Match.value(getBasis({ value: style["flexBasis"], direction })).pipe(
    Match.when(undefined, () => undefined),
    Match.orElse((v) => `flex-basis:${v}`)
  ),
  "min-width:0",
  "min-height:0",
  ...[
    ["width", "x"],
    ["minWidth", "x"],
    ["maxWidth", "x"],
    ["height", "y"],
    ["minHeight", "y"],
    ["maxHeight", "y"]
  ].map(([key, axis]) =>
    Match.value(getSize({ value: style[key!], axis: axis as "x" | "y" })).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse((v) => `${getKebab({ key: key! })}:${v}`)
    )
  )
]

export const mapTuiBoxToCss = ({ style, direction = "column" }: MapTuiBoxToCssInput): string => {
  const edges = getBorders({ style })
  const bordered = edges.length === 4
  const borderColor = Match.value(style["borderColor"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => "currentColor")
  )
  const columnGap = getNumber({ value: style["columnGap"] ?? style["gap"] })
  const rowGap = getNumber({ value: style["rowGap"] ?? style["gap"] })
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
        Match.when(Match.string, (v) => `${getKebab({ key })}:${v}`),
        Match.orElse(() => undefined)
      )
    ),
    ...mapTuiFlexToCss({ style, direction }),
    `column-gap:${columnGap}ch`,
    `row-gap:${getRounded({ n: rowGap * rowHeight })}em`,
    ...sides.map(([side, axis]) => {
      const padding = getNumber({
        value:
          style[`padding${side}`] ??
          style[
            Match.value(axis).pipe(
              Match.when("x", () => "paddingX"),
              Match.orElse(() => "paddingY")
            )
          ] ??
          style["padding"]
      })
      const edged = edges.includes(side)
      const border = Match.value(edged).pipe(
        Match.when(true, () => 0.5),
        Match.orElse(() => 0)
      )
      const unit = Match.value(axis).pipe(
        Match.when("x", () => 1),
        Match.orElse(() => rowHeight)
      )
      return `padding-${side.toLowerCase()}:calc(${getRounded({ n: (padding + border) * unit })}${cell[axis]} - ${Match.value(
        edged
      ).pipe(
        Match.when(true, () => "1px"),
        Match.orElse(() => "0px")
      )})`
    }),
    ...sides.map(([side, axis]) => {
      const margin = getSize({ value: style[`margin${side}`], axis })
      const half = Match.value(axis).pipe(
        Match.when("x", () => "0.5ch"),
        Match.orElse(() => `${getRounded({ n: 0.5 * rowHeight })}em`)
      )
      return Match.value({ margin, edged: edges.includes(side) }).pipe(
        Match.when({ edged: true }, () => `margin-${side.toLowerCase()}:calc(${margin ?? "0px"} + ${half})`),
        Match.when(
          ({ margin: m }) => m === undefined,
          () => undefined
        ),
        Match.orElse(() => `margin-${side.toLowerCase()}:${margin}`)
      )
    }),
    ...edges.map((side) => `border-${side.toLowerCase()}:1px solid ${borderColor}`),
    Match.value(style["backgroundColor"]).pipe(
      Match.when(Match.string, (c) => `background:${c}`),
      Match.orElse(() => undefined)
    ),
    ...Match.value(bordered).pipe(
      Match.when(true, () => [
        "outline-offset:0",
        `border-radius:${Match.value(style["borderStyle"]).pipe(
          Match.when("rounded", () => "0.5em"),
          Match.orElse(() => "0")
        )}`
      ]),
      Match.orElse(() => [])
    ),
    Match.value(style["overflow"]).pipe(
      Match.when("hidden", () => "overflow:hidden"),
      Match.orElse(() => undefined)
    ),
    Match.value(style["visible"]).pipe(
      Match.when(false, () => "display:none"),
      Match.orElse(() => undefined)
    )
  ]
  return entries.filter((entry) => entry !== undefined).join(";")
}

const hasBit = ({ mask, bit }: { readonly mask: unknown; readonly bit: number }) =>
  (getNumber({ value: mask }) & bit) === bit

export const mapTuiTextToCss = ({ style, background, direction = "column" }: MapTuiTextToCssInput): string => {
  const ownFg = Match.value(style["fg"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => "currentColor")
  )
  const ownBg = Match.value(style["bg"] ?? style["backgroundColor"]).pipe(
    Match.when(Match.string, (c) => c),
    Match.orElse(() => undefined)
  )
  const inverse = hasBit({ mask: style["attributes"], bit: 32 })
  const fg = Match.value(inverse).pipe(
    Match.when(true, () => ownBg ?? background),
    Match.orElse(() => ownFg)
  )
  const bg = Match.value(inverse).pipe(
    Match.when(true, () => ownFg),
    Match.orElse(() => ownBg)
  )
  return [
    ...Match.value(style["wrapMode"]).pipe(
      Match.when("none", () => ["white-space:pre", "overflow:hidden"]),
      Match.when("char", () => ["white-space:pre-wrap", "word-break:break-all"]),
      Match.orElse(() => ["white-space:pre-wrap", "overflow-wrap:anywhere"])
    ),
    ...mapTuiFlexToCss({ style, direction }).filter(
      (entry): entry is string => entry !== undefined && entry !== "min-height:0"
    ),
    `min-height:${rowHeight}em`,
    `color:${Match.value(hasBit({ mask: style["attributes"], bit: 2 })).pipe(
      Match.when(true, () => `color-mix(in srgb, ${fg} 50%, ${bg ?? background})`),
      Match.orElse(() => fg)
    )}`,
    ...Match.value(bg).pipe(
      Match.when(undefined, () => []),
      Match.orElse((c) => [`background:${c}`])
    ),
    ...Match.value(hasBit({ mask: style["attributes"], bit: 1 })).pipe(
      Match.when(true, () => ["font-weight:700"]),
      Match.orElse(() => [])
    ),
    ...Match.value(hasBit({ mask: style["attributes"], bit: 4 })).pipe(
      Match.when(true, () => ["font-style:italic"]),
      Match.orElse(() => [])
    ),
    ...Match.value(hasBit({ mask: style["attributes"], bit: 8 })).pipe(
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
