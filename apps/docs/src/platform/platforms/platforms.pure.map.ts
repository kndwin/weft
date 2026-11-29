import { Match, Predicate } from "effect"
import type { MapNativeStyleToCssInput, MapSpecimensToSourceInput, Specimen } from "./platforms.schema.ts"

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

const mapSpecimenToOptions = (specimen: Specimen, terminal: boolean) =>
  [
    ...Match.value(specimen.tone).pipe(
      Match.when(undefined, () => []),
      Match.orElse((tone) => [`tone: "${tone}"`])
    ),
    ...Match.value(specimen.size).pipe(
      Match.when(undefined, () => []),
      Match.orElse((size) => [`size: "${size}"`])
    ),
    `label: "${specimen.label}"`,
    ...Match.value(specimen.disabled === true).pipe(
      Match.when(true, () => ["disabled: true"]),
      Match.orElse(() => [])
    ),
    ...Match.value(specimen.pressed === true).pipe(
      Match.when(true, () => ["pressed: true"]),
      Match.orElse(() => [])
    ),
    ...Match.value(terminal && specimen.focused === true).pipe(
      Match.when(true, () => ["focused: true"]),
      Match.orElse(() => [])
    )
  ].join(", ")

export const mapSpecimensToSource = ({ platform, specimens }: MapSpecimensToSourceInput): string =>
  Match.value(platform).pipe(
    Match.when("terminal", () =>
      [
        'import { ButtonTui } from "@/components/ui/button-tui"',
        "",
        'h.box.style({ flexDirection: "row", gap: 1 }).children(',
        ...specimens.map((specimen) => `  ButtonTui(h, look, { ${mapSpecimenToOptions(specimen, true)} }),`),
        ")"
      ].join("\n")
    ),
    Match.orElse(() =>
      [
        'import { ButtonNative } from "@/components/ui/button-native"',
        "",
        "h.view.style({ gap: 12 }).children(",
        ...specimens.map((specimen) => `  ButtonNative(h, look, { ${mapSpecimenToOptions(specimen, false)} }),`),
        ")"
      ].join("\n")
    )
  )
