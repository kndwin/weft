import type * as Recipe from "@weft/design-system/recipe"
import { mapCssColorToHex } from "@weft/design-system/color"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "@weft/design-system/resolve"
import { mapVarRefsToValues } from "@weft/design-system/resolve-map"
import { Array, Match, Option, Predicate, Record } from "effect"
import { defaultDarkMode, defaultFontSize, remPixels } from "../../platform/target/swiftui.constant.ts"
import type {
  BoxStyle,
  Container,
  FontWeight,
  Hex,
  LabelStyle,
  Padding,
  StackStyle,
  TextProps
} from "../../platform/target/swiftui.schema.ts"
import type { FlatStyle, GetSwiftUIStylesInput, SlotStyle } from "./resolve.schema.ts"

type Vars = Readonly<Record<string, string>>

const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/
const alphaPattern = /(?:\/\s*([\d.]+%?)|^rgba?\(\s*[^,()]+,[^,()]+,[^,()]+,\s*([\d.]+%?))\s*\)$/
const lengthPattern = /^(-?\d*\.?\d+)(px|rem|em)?$/
const monoPattern = /mono|menlo|consolas|courier/i

const passThrough = ["textStyle", "fontDesign", "fixedSize", "frameAlignment", "layoutPriority"]

const boxOnly = ["fixedSize", "frameAlignment", "layoutPriority"]

const isTagged = (value: unknown, tag: string): value is { readonly _tag: string; readonly value?: unknown } =>
  Predicate.isObject(value) && (value as { readonly _tag?: unknown })._tag === tag

const textOf = (value: unknown, vars: Vars): string =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => mapVarRefsToValues({ value: s, vars }).trim()),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(
      (v: unknown) => Predicate.isObject(v) && Predicate.isString((v as { readonly value?: unknown }).value),
      (v) => (v as { readonly value: string }).value
    ),
    Match.orElse(() => "")
  )

const pixelsOf = (css: string): Option.Option<number> =>
  Match.value(css.match(lengthPattern)).pipe(
    Match.when(null, () => Option.none()),
    Match.orElse(([, amount, unit]) =>
      Option.some(
        Number.parseFloat(amount ?? "0") *
          Match.value(unit).pipe(
            Match.whenOr("rem", "em", () => remPixels),
            Match.orElse(() => 1)
          )
      )
    )
  )

const pointsOf = (value: unknown, vars: Vars): Option.Option<number> => {
  if (isTagged(value, "Px")) {
    return Option.some((value as { readonly value: number }).value)
  }
  return pixelsOf(textOf(value, vars))
}

const percentOf = (value: unknown, vars: Vars): Option.Option<number> => {
  if (isTagged(value, "Percent")) {
    return Option.some((value as { readonly value: number }).value)
  }
  const css = textOf(value, vars)
  return Match.value(/^-?\d*\.?\d+%$/.test(css)).pipe(
    Match.when(true, () => Option.some(Number.parseFloat(css))),
    Match.orElse(() => Option.none())
  )
}

const isAuto = (value: unknown, vars: Vars): boolean =>
  isTagged(value, "Auto") || isTagged(value, "NoLimit") || ["auto", "none"].includes(textOf(value, vars))

const numberOf = (value: unknown, vars: Vars): Option.Option<number> => {
  if (isTagged(value, "Opacity") || isTagged(value, "FlexFactor")) {
    return Option.some((value as { readonly value: number }).value)
  }
  return Option.filter(Option.some(Number.parseFloat(textOf(value, vars))), (n) => !Number.isNaN(n))
}

const alphaOf = (css: string): number =>
  Match.value(css.match(alphaPattern)).pipe(
    Match.when(null, () => 1),
    Match.orElse(([, slashed, commaed]) => {
      const alpha = slashed ?? commaed ?? "1"
      return Match.value(alpha.endsWith("%")).pipe(
        Match.when(true, () => Number.parseFloat(alpha) / 100),
        Match.orElse(() => Number.parseFloat(alpha))
      )
    })
  )

const withAlpha = (hex: string, alpha: number): string =>
  Match.value(alpha >= 1).pipe(
    Match.when(true, () => hex),
    Match.orElse(
      () =>
        `${hex}${Math.round(Math.max(0, alpha) * 255)
          .toString(16)
          .padStart(2, "0")}`
    )
  )

const colorOf = (value: unknown, vars: Vars): Option.Option<string> => {
  const css = textOf(value, vars)
  if (css === "transparent") {
    return Option.some("#00000000")
  }
  const mix = css.match(mixPattern)
  if (mix !== null) {
    return Option.map(mapCssColorToHex({ color: mix[1] ?? "" }), (hex) =>
      withAlpha(hex, Number.parseFloat(mix[2] ?? "100") / 100)
    )
  }
  return Option.map(mapCssColorToHex({ color: css }), (hex) => withAlpha(hex, alphaOf(css)))
}

const weights: ReadonlyArray<FontWeight> = [
  "ultraLight",
  "thin",
  "light",
  "regular",
  "medium",
  "semibold",
  "bold",
  "heavy",
  "black"
]

const weightOf = (value: unknown, vars: Vars): Option.Option<FontWeight> => {
  const weight = Match.value(textOf(value, vars)).pipe(
    Match.when("normal", () => 400),
    Match.when("bold", () => 700),
    Match.orElse((s) => Number.parseFloat(s))
  )
  return Match.value(Number.isNaN(weight)).pipe(
    Match.when(true, () => Option.none()),
    Match.orElse(() => Array.get(weights, Math.min(8, Math.max(0, Math.round(weight / 100) - 1))))
  )
}

const edges: Readonly<Record<string, ReadonlyArray<string>>> = {
  padding: ["top", "leading", "bottom", "trailing"],
  paddingInline: ["leading", "trailing"],
  paddingBlock: ["top", "bottom"],
  paddingTop: ["top"],
  paddingRight: ["trailing"],
  paddingBottom: ["bottom"],
  paddingLeft: ["leading"]
}

const frames: Readonly<Record<string, readonly [string, string]>> = {
  width: ["width", "maxWidth"],
  height: ["height", "maxHeight"],
  maxWidth: ["maxWidth", "maxWidth"],
  maxHeight: ["maxHeight", "maxHeight"]
}

const minimums: Readonly<Record<string, string>> = { minWidth: "minWidth", minHeight: "minHeight" }

const textAlignments: Readonly<Record<string, string>> = {
  left: "leading",
  start: "leading",
  center: "center",
  right: "trailing",
  end: "trailing"
}

const empty: FlatStyle = {
  box: {},
  insets: {},
  stack: {},
  label: {},
  text: {},
  colors: {},
  display: undefined,
  direction: undefined,
  align: undefined,
  borderWidth: undefined,
  lineHeight: undefined,
  lineHeightScale: undefined,
  dropped: []
}

const drop = (flat: FlatStyle, prop: string): FlatStyle => ({ ...flat, dropped: Array.dedupe([...flat.dropped, prop]) })

const withBox = (flat: FlatStyle, box: FlatStyle["box"]): FlatStyle => ({ ...flat, box: { ...flat.box, ...box } })

const withText = (flat: FlatStyle, text: FlatStyle["text"]): FlatStyle => ({ ...flat, text: { ...flat.text, ...text } })

const withColor = (flat: FlatStyle, prop: string, key: string, color: Option.Option<string>): FlatStyle =>
  Option.match(color, {
    onNone: () => drop(flat, prop),
    onSome: (hex) => ({ ...flat, colors: { ...flat.colors, [key]: hex } })
  })

const setOr = <A>(flat: FlatStyle, prop: string, option: Option.Option<A>, place: (f: FlatStyle, v: A) => FlatStyle) =>
  Option.match(option, { onNone: () => drop(flat, prop), onSome: (value) => place(flat, value) })

const keyword = (
  flat: FlatStyle,
  prop: string,
  value: unknown,
  vars: Vars,
  table: Readonly<Record<string, string>>,
  key: string
) => setOr(flat, prop, Record.get(table, textOf(value, vars)), (f, v) => withText(f, { [key]: v }))

const applyFrame = (flat: FlatStyle, prop: string, value: unknown, vars: Vars, keys: readonly [string, string]) => {
  if (isAuto(value, vars)) {
    return flat
  }
  return Match.value(percentOf(value, vars)).pipe(
    Match.when(
      (p) => Option.contains(p, 100),
      () => withBox(flat, { [keys[1]]: "fill" })
    ),
    Match.when(Option.isSome, () => drop(flat, prop)),
    Match.orElse(() => setOr(flat, prop, pointsOf(value, vars), (f, v) => withBox(f, { [keys[0]]: v })))
  )
}

const textProps = [
  "fontSize",
  "fontWeight",
  "fontFamily",
  "fontStyle",
  "textDecoration",
  "textDecorationLine",
  "textAlign",
  "textTransform",
  "letterSpacing",
  "whiteSpace",
  "textOverflow",
  "lineHeight"
]

const applyTextProp = (flat: FlatStyle, prop: string, value: unknown, vars: Vars): FlatStyle =>
  Match.value(prop).pipe(
    Match.when("fontSize", () => setOr(flat, prop, pointsOf(value, vars), (f, v) => withText(f, { fontSize: v }))),
    Match.when("fontWeight", () => setOr(flat, prop, weightOf(value, vars), (f, v) => withText(f, { fontWeight: v }))),
    Match.when("fontFamily", () =>
      Match.value(monoPattern.test(textOf(value, vars))).pipe(
        Match.when(true, () => withText(flat, { monospaced: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("fontStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("italic", () => withText(flat, { italic: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.whenOr("textDecoration", "textDecorationLine", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("underline", () => withText(flat, { underline: true })),
        Match.when("line-through", () => withText(flat, { strikethrough: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("textAlign", () => keyword(flat, prop, value, vars, textAlignments, "multilineTextAlignment")),
    Match.when("textTransform", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.whenOr("uppercase", "lowercase", (textCase) => withText(flat, { textCase })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("letterSpacing", () => setOr(flat, prop, pointsOf(value, vars), (f, v) => withText(f, { tracking: v }))),
    Match.when("whiteSpace", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.whenOr("nowrap", "pre", () => withText(flat, { lineLimit: 1 })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("textOverflow", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("ellipsis", () => withText(flat, { truncationMode: "tail" })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("lineHeight", () =>
      Match.value(isTagged(value, "LineHeight")).pipe(
        Match.when(true, () => ({ ...flat, lineHeightScale: (value as { readonly value: number }).value })),
        Match.orElse(() => setOr(flat, prop, pointsOf(value, vars), (f, v) => ({ ...f, lineHeight: v })))
      )
    ),
    Match.orElse(() => drop(flat, prop))
  )

const applyProp = (flat: FlatStyle, prop: string, value: unknown, vars: Vars): FlatStyle => {
  if (textProps.includes(prop)) {
    return applyTextProp(flat, prop, value, vars)
  }
  if (passThrough.includes(prop)) {
    return Match.value(boxOnly.includes(prop)).pipe(
      Match.when(true, () => withBox(flat, { [prop]: value })),
      Match.orElse(() =>
        Match.value(prop).pipe(
          Match.when("textStyle", () => ({ ...flat, label: { ...flat.label, textStyle: value } })),
          Match.orElse(() => withText(flat, { [prop]: value }))
        )
      )
    )
  }
  const sides = edges[prop]
  if (sides !== undefined) {
    return setOr(flat, prop, pointsOf(value, vars), (f, v) => ({
      ...f,
      insets: { ...f.insets, ...Record.fromEntries(sides.map((side) => [side, v])) }
    }))
  }
  const frame = frames[prop]
  if (frame !== undefined) {
    return applyFrame(flat, prop, value, vars, frame)
  }
  const minimum = minimums[prop]
  if (minimum !== undefined) {
    return setOr(flat, prop, pointsOf(value, vars), (f, v) => withBox(f, { [minimum]: v }))
  }
  return Match.value(prop).pipe(
    Match.when("display", () => ({ ...flat, display: textOf(value, vars) })),
    Match.when("flexDirection", () => ({ ...flat, direction: textOf(value, vars) })),
    Match.when("alignItems", () => ({ ...flat, align: textOf(value, vars) })),
    Match.when("justifyContent", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.whenOr("flex-start", "start", "normal", () => flat),
        Match.orElse(() => drop(flat, prop))
      )
    ),
    Match.whenOr("gap", "rowGap", "columnGap", () =>
      setOr(flat, prop, pointsOf(value, vars), (f, v) => ({ ...f, stack: { ...f.stack, spacing: v } }))
    ),
    Match.whenOr("background", "backgroundColor", () => withColor(flat, prop, "fill", colorOf(value, vars))),
    Match.when("borderColor", () => withColor(flat, prop, "border", colorOf(value, vars))),
    Match.when("color", () => withColor(flat, prop, "foreground", colorOf(value, vars))),
    Match.when("borderWidth", () => setOr(flat, prop, pointsOf(value, vars), (f, v) => ({ ...f, borderWidth: v }))),
    Match.when("borderStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => ({ ...flat, borderWidth: 0 })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("borderRadius", () =>
      setOr(flat, prop, pointsOf(value, vars), (f, v) => withBox(f, { cornerRadius: v }))
    ),
    Match.when("opacity", () => setOr(flat, prop, numberOf(value, vars), (f, v) => withBox(f, { opacity: v }))),
    Match.when("zIndex", () => setOr(flat, prop, numberOf(value, vars), (f, v) => withBox(f, { zIndex: v }))),
    Match.orElse(() => drop(flat, prop))
  )
}

const containerOf = (flat: FlatStyle): Container =>
  Match.value(flat.direction).pipe(
    Match.whenOr("column", "column-reverse", (): Container => "stack"),
    Match.whenOr("row", "row-reverse", (): Container => "row"),
    Match.orElse(() =>
      Match.value(flat.display).pipe(
        Match.whenOr("flex", "inline-flex", (): Container => "row"),
        Match.orElse((): Container => "stack")
      )
    )
  )

const alignmentOf = (container: Container, align: string | undefined): Option.Option<string> => {
  const edge = Match.value(align).pipe(
    Match.whenOr("flex-start", "start", () => "start"),
    Match.when("center", () => "center"),
    Match.whenOr("flex-end", "end", () => "end"),
    Match.orElse(() => "")
  )
  const table: Readonly<Record<string, string>> = Match.value(container).pipe(
    Match.when("row", () => ({ start: "top", center: "center", end: "bottom" })),
    Match.orElse(() => ({ start: "leading", center: "center", end: "trailing" }))
  )
  return Record.get(table, edge)
}

const paddingOf = (insets: Readonly<Record<string, number>>): Option.Option<Padding> => {
  const values = Record.values(insets)
  if (values.length === 0) {
    return Option.none()
  }
  const first = values[0] ?? 0
  return Match.value(values.length === 4 && values.every((v) => v === first)).pipe(
    Match.when(true, (): Option.Option<Padding> => Option.some(first)),
    Match.orElse((): Option.Option<Padding> => Option.some(insets))
  )
}

const pairOf = (light: FlatStyle, dark: FlatStyle, key: string) =>
  Option.map(Record.get(light.colors, key), (hex) => ({
    light: hex as Hex,
    dark: (dark.colors[key] ?? hex) as Hex
  }))

const lineSpacingOf = (flat: FlatStyle): Option.Option<number> => {
  const size = (flat.text["fontSize"] as number | undefined) ?? defaultFontSize
  const height = Match.value(flat.lineHeightScale).pipe(
    Match.when(undefined, () => Option.fromNullishOr(flat.lineHeight)),
    Match.orElse((scale) => Option.some(scale * size))
  )
  return Option.map(height, (h) => Math.max(0, Math.round(h - size)))
}

const toSlotStyle = (light: FlatStyle, dark: FlatStyle): SlotStyle => {
  const container = containerOf(light)
  const border = pairOf(light, dark, "border")
  const borderWidth = light.borderWidth ?? 0
  const lineSpacing = lineSpacingOf(light)
  const dropBorder = Option.isNone(border) && borderWidth > 0
  const box = Record.getSomes<string, unknown>({
    padding: paddingOf(light.insets),
    fill: pairOf(light, dark, "fill"),
    border: Match.value(borderWidth > 0).pipe(
      Match.when(true, () => Option.map(border, (color) => ({ color, width: borderWidth }))),
      Match.orElse(() => Option.none())
    )
  })
  return {
    box: { ...light.box, ...box } as BoxStyle,
    stack: Record.getSomes<string, unknown>({
      spacing: Option.fromNullishOr(light.stack["spacing"] as number | undefined),
      alignment: alignmentOf(container, light.align)
    }) as StackStyle,
    label: {
      ...light.label,
      ...Record.getSomes<string, unknown>({ foreground: pairOf(light, dark, "foreground") })
    } as LabelStyle,
    text: { ...light.text, ...Record.getSomes<string, unknown>({ lineSpacing }) } as TextProps,
    container,
    dropped: Array.dedupe([
      ...light.dropped,
      ...Match.value(dropBorder).pipe(
        Match.when(true, () => ["borderColor"]),
        Match.orElse((): ReadonlyArray<string> => [])
      ),
      ...Match.value(light.display).pipe(
        Match.when("none", () => ["display"]),
        Match.orElse((): ReadonlyArray<string> => [])
      )
    ])
  }
}

const flatten = (entries: ReadonlyArray<readonly [string, unknown]>, vars: Vars) =>
  Array.reduce(entries, empty, (flat, [prop, value]) => applyProp(flat, prop, value, vars))

export const getSwiftUIStyles = <Slot extends string, P>({
  recipe,
  theme,
  mode,
  darkMode,
  props,
  states
}: GetSwiftUIStylesInput & { readonly recipe: Recipe.Recipe<any, Slot, P, any>; readonly props?: NoInfer<P> }): {
  readonly [S in Slot]: SlotStyle
} => {
  const light = getModeVars({
    theme,
    ...Match.value(mode).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((name) => ({ mode: name }))
    )
  })
  const dark = getModeVars({ theme, mode: darkMode ?? defaultDarkMode })
  const declarations = getSlotDeclarations({
    recipe: getThemeRecipe({ recipe, theme }),
    props,
    states
  } as never) as Readonly<Record<string, ReadonlyArray<readonly [string, unknown]>>>
  return Record.fromEntries(
    Record.toEntries(declarations).map(([slot, entries]) => [
      slot,
      toSlotStyle(flatten(entries, light), flatten(entries, dark))
    ])
  ) as unknown as { readonly [S in Slot]: SlotStyle }
}
