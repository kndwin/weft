import { Match, Predicate } from "effect"
import type { MapNativeStyleToCssInput, MapSpecimensToSourceInput, MapValueToSourceInput } from "./platforms.schema.ts"

const unitless = ["opacity", "flexGrow", "flexShrink", "zIndex", "fontWeight", "aspectRatio"]

const skipped = [
  "borderCurve",
  "elevation",
  "includeFontPadding",
  "shadowColor",
  "shadowOffset",
  "shadowOpacity",
  "shadowRadius"
]

const toKebab = (name: string) => name.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const toRgba = (hex: string, opacity: number) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

const toValue = (name: string, value: unknown) =>
  Match.value(value).pipe(
    Match.when(Predicate.isNumber, (n) =>
      Match.value(unitless.includes(name)).pipe(
        Match.when(true, () => String(n)),
        Match.orElse(() => `${n}px`)
      )
    ),
    Match.when(
      () => name === "fontFamily",
      (family) => `"${String(family)}"`
    ),
    Match.when(Array.isArray, (values) => values.join(" ")),
    Match.orElse((other) => String(other))
  )

export const mapNativeStyleToCss = ({ style }: MapNativeStyleToCssInput): string => {
  const declarations = Object.entries(style)
    .filter(([name, value]) => value !== undefined && !skipped.includes(name))
    .map(([name, value]) => `${toKebab(name)}:${toValue(name, value)}`)
  const offset = style["shadowOffset"] as { readonly width: number; readonly height: number } | undefined
  const shadow = Match.value(Predicate.isString(style["shadowColor"]) && offset !== undefined).pipe(
    Match.when(true, () => [
      `box-shadow:${offset?.width ?? 0}px ${offset?.height ?? 0}px ${String(style["shadowRadius"] ?? 0)}px ${toRgba(
        String(style["shadowColor"]),
        Number(style["shadowOpacity"] ?? 1)
      )}`
    ]),
    Match.orElse(() => [])
  )
  return [...declarations, ...shadow].join(";")
}

export const mapValueToSource = ({ value }: MapValueToSourceInput): string =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => JSON.stringify(text)),
    Match.when(
      (v: unknown) => Array.isArray(v),
      (items) => `[${(items as ReadonlyArray<unknown>).map((item) => mapValueToSource({ value: item })).join(", ")}]`
    ),
    Match.when(
      (v: unknown) => typeof v === "object" && v !== null,
      (object) =>
        `{ ${Object.entries(object as Record<string, unknown>)
          .filter(([, entry]) => entry !== undefined)
          .map(([key, entry]) => `${key}: ${mapValueToSource({ value: entry })}`)
          .join(", ")} }`
    ),
    Match.orElse((other) => String(other))
  )

export const mapSpecimensToSource = ({
  component,
  module,
  layout,
  native,
  specimens
}: MapSpecimensToSourceInput): string =>
  [
    `import { ${component} } from "@/components/ui/${module}"`,
    "",
    Match.value(native).pipe(
      Match.when(true, () => `h.view.style({ flexDirection: "${layout}", gap: 12 }).children(`),
      Match.orElse(() => `h.box.style({ flexDirection: "${layout}", gap: 1 }).children(`)
    ),
    ...specimens.map((specimen) => `  ${component}(h, look, ${mapValueToSource({ value: specimen })}),`),
    ")"
  ].join("\n")
