import type * as Recipe from "@weft/design-system/recipe"
import { mapCssColorToHex } from "@weft/design-system/color"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "@weft/design-system/resolve"
import { mapVarRefsToValues } from "@weft/design-system/resolve-map"
import { Array, Match, Option, Predicate, Record } from "effect"
import { defaultFontSize, remPixels, smallShadowBlur } from "../../platform/target/gpui.constant.ts"
import { GpuiFlagsSchema } from "../../platform/target/gpui.schema.ts"
import type { Container, GpuiStyle, Hex, Length, Size } from "../../platform/target/gpui.schema.ts"
import type { FlatStyle, GetGpuiStylesInput, SlotStyle } from "./resolve.schema.ts"

type Vars = Readonly<Record<string, string>>

const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/
const alphaPattern = /(?:\/\s*([\d.]+%?)|^rgba?\(\s*[^,()]+,[^,()]+,[^,()]+,\s*([\d.]+%?))\s*\)$/
const lengthPattern = /^(-?\d*\.?\d+)(px|rem)?$/
const shadowPattern = /^(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?(?:\s+(-?[\d.]+)(?:px)?)?\s+(.+)$/

const flags = Object.keys(GpuiFlagsSchema.fields)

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
            Match.when("rem", () => remPixels),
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

const lengthOf = (value: unknown, vars: Vars): Option.Option<Length> =>
  Option.orElse(
    Option.map(percentOf(value, vars), (p): Length => `${p}%`),
    () => pointsOf(value, vars)
  )

const sizeOf = (value: unknown, vars: Vars): Option.Option<Size> =>
  Match.value(isTagged(value, "Auto") || textOf(value, vars) === "auto").pipe(
    Match.when(true, (): Option.Option<Size> => Option.some("auto")),
    Match.orElse(() => lengthOf(value, vars))
  )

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

const withAlpha = (hex: string, alpha: number): Hex =>
  Match.value(alpha >= 1).pipe(
    Match.when(true, (): Hex => hex as Hex),
    Match.orElse(
      (): Hex =>
        `${hex as Hex}${Math.round(Math.max(0, alpha) * 255)
          .toString(16)
          .padStart(2, "0")}`
    )
  )

const colorOf = (value: unknown, vars: Vars): Option.Option<Hex> => {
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

const weightOf = (value: unknown, vars: Vars): Option.Option<number> =>
  Option.filter(
    Option.some(
      Match.value(textOf(value, vars)).pipe(
        Match.when("normal", () => 400),
        Match.when("bold", () => 700),
        Match.orElse((s) => Number.parseFloat(s))
      )
    ),
    (n) => !Number.isNaN(n)
  )

const fontFamilyOf = (value: unknown, vars: Vars): Option.Option<string> =>
  Option.filter(
    Option.some(
      textOf(value, vars)
        .split(",")[0]
        ?.trim()
        .replaceAll(/^["']|["']$/g, "") ?? ""
    ),
    (family) => family.length > 0
  )

const shadowFlagOf = (value: unknown, vars: Vars): Option.Option<keyof GpuiStyle> => {
  const css =
    textOf(value, vars)
      .split(/,(?![^(]*\))/)[0]
      ?.trim() ?? ""
  const match = css.match(shadowPattern)
  if (match === null) {
    return Option.none()
  }
  return Option.some(
    Match.value(Number.parseFloat(match[3] ?? "0") <= smallShadowBlur).pipe(
      Match.when(true, (): keyof GpuiStyle => "shadow_xs"),
      Match.orElse((): keyof GpuiStyle => "shadow_lg")
    )
  )
}

const lengths: Readonly<Record<string, keyof GpuiStyle>> = {
  padding: "p",
  paddingInline: "px",
  paddingBlock: "py",
  paddingTop: "pt",
  paddingRight: "pr",
  paddingBottom: "pb",
  paddingLeft: "pl",
  gap: "gap",
  rowGap: "gap_y",
  columnGap: "gap_x",
  top: "top",
  left: "left"
}

const sizes: Readonly<Record<string, keyof GpuiStyle>> = {
  minWidth: "min_w",
  maxWidth: "max_w",
  minHeight: "min_h",
  margin: "m",
  marginInline: "mx",
  marginBlock: "my"
}

const absolutes: Readonly<Record<string, keyof GpuiStyle>> = {
  borderRadius: "rounded",
  borderWidth: "border",
  borderTopWidth: "border_t",
  borderBottomWidth: "border_b",
  fontSize: "text_size"
}

const colors: Readonly<Record<string, keyof GpuiStyle>> = {
  background: "bg",
  backgroundColor: "bg",
  color: "text_color",
  borderColor: "border_color"
}

const fills: Readonly<Record<string, readonly [keyof GpuiStyle, keyof GpuiStyle]>> = {
  width: ["w", "w_full"],
  height: ["h", "h_full"]
}

const keywordFlags: Readonly<Record<string, Readonly<Record<string, keyof GpuiStyle | "">>>> = {
  alignItems: { center: "items_center", stretch: "items_stretch", normal: "" },
  justifyContent: {
    center: "justify_center",
    "space-between": "justify_between",
    "flex-start": "",
    start: "",
    normal: ""
  },
  flexWrap: { wrap: "flex_wrap", nowrap: "" },
  whiteSpace: { normal: "whitespace_normal", nowrap: "" },
  cursor: { pointer: "cursor_pointer", grab: "cursor_grab", grabbing: "cursor_grabbing", default: "", auto: "" },
  overflow: { hidden: "overflow_hidden", auto: "overflow_y_scroll", scroll: "overflow_y_scroll", visible: "" },
  overflowY: { hidden: "overflow_hidden", auto: "overflow_y_scroll", scroll: "overflow_y_scroll", visible: "" },
  overflowX: { hidden: "overflow_hidden", auto: "overflow_x_scroll", scroll: "overflow_x_scroll", visible: "" },
  inset: { "0": "inset_0", "0px": "inset_0" }
}

const empty: FlatStyle = {
  style: {},
  display: undefined,
  direction: undefined,
  position: undefined,
  lineHeightScale: undefined,
  dropped: []
}

const withStyle = (flat: FlatStyle, style: FlatStyle["style"]): FlatStyle => ({
  ...flat,
  style: { ...flat.style, ...style }
})

const drop = (flat: FlatStyle, prop: string): FlatStyle => ({ ...flat, dropped: Array.dedupe([...flat.dropped, prop]) })

const set = <A>(flat: FlatStyle, prop: string, option: Option.Option<A>, key: string): FlatStyle =>
  Option.match(option, {
    onNone: () => drop(flat, prop),
    onSome: (value) => withStyle(flat, { [key]: value })
  })

const applyKeyword = (flat: FlatStyle, prop: string, table: Readonly<Record<string, string>>, css: string) =>
  Option.match(Record.get(table, css), {
    onNone: () => drop(flat, prop),
    onSome: (key) =>
      Match.value(key).pipe(
        Match.when("", () => flat),
        Match.orElse((name) => withStyle(flat, { [name]: true }))
      )
  })

const applyProp = (flat: FlatStyle, prop: string, value: unknown, vars: Vars): FlatStyle => {
  if (flags.includes(prop)) {
    return withStyle(flat, { [prop]: value })
  }
  if (prop in lengths) {
    return set(flat, prop, lengthOf(value, vars), lengths[prop] ?? prop)
  }
  if (prop in sizes) {
    return set(flat, prop, sizeOf(value, vars), sizes[prop] ?? prop)
  }
  if (prop in absolutes) {
    return set(flat, prop, pointsOf(value, vars), absolutes[prop] ?? prop)
  }
  if (prop in colors) {
    return set(flat, prop, colorOf(value, vars), colors[prop] ?? prop)
  }
  if (prop in keywordFlags) {
    return applyKeyword(flat, prop, keywordFlags[prop] ?? {}, textOf(value, vars))
  }
  const fill = fills[prop]
  if (fill !== undefined) {
    return Match.value(percentOf(value, vars)).pipe(
      Match.when(
        (p) => Option.contains(p, 100),
        () => withStyle(flat, { [fill[1]]: true })
      ),
      Match.orElse(() => set(flat, prop, sizeOf(value, vars), fill[0]))
    )
  }
  return Match.value(prop).pipe(
    Match.when("display", () => ({ ...flat, display: textOf(value, vars) })),
    Match.when("flexDirection", () => ({ ...flat, direction: textOf(value, vars) })),
    Match.when("position", () => ({ ...flat, position: textOf(value, vars) })),
    Match.when("flexGrow", () =>
      Match.value(numberOf(value, vars)).pipe(
        Match.when(
          (n) => Option.exists(n, (g) => g > 0),
          () => withStyle(flat, { flex_1: true })
        ),
        Match.orElse(() => flat)
      )
    ),
    Match.when("flexShrink", () =>
      Match.value(Option.contains(numberOf(value, vars), 0) && flat.style["flex_1"] !== true).pipe(
        Match.when(true, () => withStyle(flat, { flex_none: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("opacity", () => set(flat, prop, numberOf(value, vars), "opacity")),
    Match.when("fontWeight", () => set(flat, prop, weightOf(value, vars), "font_weight")),
    Match.when("fontFamily", () => set(flat, prop, fontFamilyOf(value, vars), "font_family")),
    Match.when("lineHeight", () =>
      Match.value(isTagged(value, "LineHeight")).pipe(
        Match.when(true, () => ({ ...flat, lineHeightScale: (value as { readonly value: number }).value })),
        Match.orElse(() => set(flat, prop, pointsOf(value, vars), "line_height"))
      )
    ),
    Match.when("borderStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => withStyle(flat, { border: 0 })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("boxShadow", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => flat),
        Match.orElse((css) =>
          Option.match(shadowFlagOf(css, vars), {
            onNone: () => drop(flat, prop),
            onSome: (key) => withStyle(flat, { [key]: true })
          })
        )
      )
    ),
    Match.orElse(() => drop(flat, prop))
  )
}

const containerOf = (flat: FlatStyle): Container =>
  Match.value(flat.direction).pipe(
    Match.whenOr("column", "column-reverse", (): Container => "column"),
    Match.whenOr("row", "row-reverse", (): Container => "row"),
    Match.orElse(() =>
      Match.value(flat.display).pipe(
        Match.whenOr("flex", "inline-flex", (): Container => "row"),
        Match.orElse((): Container => "div")
      )
    )
  )

const lineHeightOf = (flat: FlatStyle): Readonly<Record<string, unknown>> =>
  Match.value(flat.lineHeightScale).pipe(
    Match.when(undefined, (): Readonly<Record<string, unknown>> => ({})),
    Match.orElse((scale) => ({
      line_height: Math.round(scale * ((flat.style["text_size"] as number | undefined) ?? defaultFontSize))
    }))
  )

const extrasOf = (flat: FlatStyle): Readonly<Record<string, unknown>> =>
  Match.value(flat.position).pipe(
    Match.when("absolute", () => ({ absolute: true })),
    Match.orElse(() => ({}))
  )

const droppedOf = (flat: FlatStyle): ReadonlyArray<string> =>
  Array.dedupe([
    ...flat.dropped,
    ...Match.value(flat.display).pipe(
      Match.when("none", () => ["display"]),
      Match.orElse((): ReadonlyArray<string> => [])
    ),
    ...Match.value(flat.position).pipe(
      Match.whenOr(undefined, "absolute", "relative", "static", (): ReadonlyArray<string> => []),
      Match.orElse(() => ["position"])
    )
  ])

const toSlotStyle = (flat: FlatStyle): SlotStyle => ({
  style: Record.filter(
    { ...flat.style, ...lineHeightOf(flat), ...extrasOf(flat) },
    (v) => v !== undefined
  ) as GpuiStyle,
  container: containerOf(flat),
  dropped: droppedOf(flat)
})

export const getGpuiStyles = <Slot extends string, P>({
  recipe,
  theme,
  mode,
  props,
  states
}: GetGpuiStylesInput & { readonly recipe: Recipe.Recipe<any, Slot, P, any>; readonly props?: NoInfer<P> }): {
  readonly [S in Slot]: SlotStyle
} => {
  const vars = getModeVars({
    theme,
    ...Match.value(mode).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((name) => ({ mode: name }))
    )
  })
  const declarations = getSlotDeclarations({
    recipe: getThemeRecipe({ recipe, theme }),
    props,
    states
  } as never) as Readonly<Record<string, ReadonlyArray<readonly [string, unknown]>>>
  return Record.fromEntries(
    Record.toEntries(declarations).map(([slot, entries]) => [
      slot,
      toSlotStyle(Array.reduce(entries, empty, (flat, [prop, value]) => applyProp(flat, prop, value, vars)))
    ])
  ) as unknown as { readonly [S in Slot]: SlotStyle }
}
