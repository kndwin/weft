import type * as Recipe from "@weft/design-system/recipe"
import { mapCssColorToHex } from "@weft/design-system/color"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "@weft/design-system/resolve"
import { mapVarRefsToValues } from "@weft/design-system/resolve-map"
import { Array, Match, Option, Predicate, Record } from "effect"
import { defaultFontSize, remPixels } from "../../platform/target/native.constant.ts"
import type { Dimension, FlatStyle, GetNativeStylesInput, Shadow, SlotStyle } from "./resolve.schema.ts"

type Vars = Readonly<Record<string, string>>

const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/
const alphaPattern = /(?:\/\s*([\d.]+%?)|^rgba?\(\s*[^,()]+,[^,()]+,[^,()]+,\s*([\d.]+%?))\s*\)$/
const lengthPattern = /^(-?\d*\.?\d+)(px|rem)?$/
const shadowPattern = /^(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?(?:\s+(-?[\d.]+)(?:px)?)?\s+(.+)$/

const isTagged = (value: unknown, tag: string): value is { readonly _tag: string; readonly value?: unknown } =>
  Predicate.isObject(value) && (value as { readonly _tag?: unknown })._tag === tag

const textOf = (value: unknown, vars: Vars): string | undefined =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => mapVarRefsToValues({ value: s, vars }).trim()),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(
      (v: unknown) => Predicate.isObject(v) && Predicate.isString((v as { readonly value?: unknown }).value),
      (v) => (v as { readonly value: string }).value
    ),
    Match.orElse(() => undefined)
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

const dimensionOf = (value: unknown, vars: Vars): Option.Option<Dimension> => {
  if (isTagged(value, "Px")) {
    return Option.some((value as { readonly value: number }).value)
  }
  if (isTagged(value, "Percent")) {
    return Option.some(`${(value as { readonly value: number }).value}%` as const)
  }
  if (isTagged(value, "Auto")) {
    return Option.some("auto" as const)
  }
  if (isTagged(value, "NoLimit")) {
    return Option.none()
  }
  const css = textOf(value, vars) ?? ""
  return Match.value(css).pipe(
    Match.when("auto", () => Option.some<Dimension>("auto")),
    Match.when(
      (s) => /^-?\d*\.?\d+%$/.test(s),
      (s) => Option.some<Dimension>(`${Number.parseFloat(s)}%`)
    ),
    Match.orElse((s) => pixelsOf(s))
  )
}

const pointsOf = (value: unknown, vars: Vars): Option.Option<number> =>
  Option.filter(dimensionOf(value, vars), Predicate.isNumber)

const numberOf = (value: unknown, vars: Vars): Option.Option<number> => {
  if (isTagged(value, "Opacity") || isTagged(value, "LineHeight") || isTagged(value, "FlexFactor")) {
    return Option.some((value as { readonly value: number }).value)
  }
  return Option.filter(Option.some(Number.parseFloat(textOf(value, vars) ?? "")), (n) => !Number.isNaN(n))
}

const alphaOf = (css: string): number =>
  Match.value(css.match(alphaPattern)).pipe(
    Match.when(null, () => 1),
    Match.orElse(([, slashed, commaed]) => {
      const alpha = slashed ?? commaed
      return Match.value((alpha ?? "1").endsWith("%")).pipe(
        Match.when(true, () => Number.parseFloat(alpha ?? "100") / 100),
        Match.orElse(() => Number.parseFloat(alpha ?? "1"))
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

const colorOfCss = (css: string): Option.Option<string> => {
  if (css === "transparent") {
    return Option.some("transparent")
  }
  const mix = css.match(mixPattern)
  if (mix !== null) {
    return Option.map(mapCssColorToHex({ color: mix[1] ?? "" }), (hex) =>
      withAlpha(hex, Number.parseFloat(mix[2] ?? "100") / 100)
    )
  }
  return Option.map(mapCssColorToHex({ color: css }), (hex) => withAlpha(hex, alphaOf(css)))
}

const colorOf = (value: unknown, vars: Vars): Option.Option<string> => colorOfCss(textOf(value, vars) ?? "")

const shadowOf = (value: unknown, vars: Vars): Option.Option<Shadow> => {
  const css = (textOf(value, vars) ?? "").split(/,(?![^(]*\))/)[0]?.trim() ?? ""
  const match = css.match(shadowPattern)
  if (match === null) {
    return Option.none()
  }
  const [, x = "0", y = "0", blur = "0", , color = ""] = match
  return Option.map(mapCssColorToHex({ color }), (hex) => ({
    shadowColor: hex,
    shadowOffset: { width: Number.parseFloat(x), height: Number.parseFloat(y) },
    shadowOpacity: alphaOf(color),
    shadowRadius: Number.parseFloat(blur),
    elevation: Math.max(1, Math.round((Number.parseFloat(y) + Number.parseFloat(blur)) / 2))
  }))
}

const fontFamilyOf = (value: unknown, vars: Vars): Option.Option<string> =>
  Option.filter(
    Option.some(
      (textOf(value, vars) ?? "")
        .split(",")[0]
        ?.trim()
        .replaceAll(/^["']|["']$/g, "") ?? ""
    ),
    (family) => family.length > 0
  )

const viewDimensions = [
  "gap",
  "rowGap",
  "columnGap",
  "padding",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "paddingInline",
  "paddingBlock",
  "margin",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "marginInline",
  "marginBlock",
  "width",
  "height",
  "minWidth",
  "minHeight",
  "maxWidth",
  "maxHeight",
  "top",
  "right",
  "bottom",
  "left",
  "inset",
  "flexBasis"
]

const viewPoints = [
  "borderRadius",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius",
  "borderWidth",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "outlineWidth",
  "outlineOffset"
]

const viewKeywords = ["flexDirection", "alignItems", "alignSelf", "alignContent", "justifyContent", "position"]

const viewNumbers = ["flexGrow", "flexShrink", "opacity", "zIndex", "aspectRatio", "elevation"]

const viewColors = ["borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]

const passThrough = ["borderCurve"]

const textPassThrough = ["includeFontPadding"]

const empty: FlatStyle = { view: {}, text: {}, lineHeightScale: undefined, dropped: [] }

const withView = (flat: FlatStyle, view: FlatStyle["view"]): FlatStyle => ({ ...flat, view: { ...flat.view, ...view } })

const withText = (flat: FlatStyle, text: FlatStyle["text"]): FlatStyle => ({ ...flat, text: { ...flat.text, ...text } })

const drop = (flat: FlatStyle, prop: string): FlatStyle => ({ ...flat, dropped: Array.dedupe([...flat.dropped, prop]) })

const set = <A>(
  flat: FlatStyle,
  prop: string,
  option: Option.Option<A>,
  place: (flat: FlatStyle, value: A) => FlatStyle
): FlatStyle =>
  Option.match(option, {
    onNone: () => drop(flat, prop),
    onSome: (value) => place(flat, value)
  })

const applyProp = (flat: FlatStyle, prop: string, value: unknown, vars: Vars): FlatStyle => {
  if (viewDimensions.includes(prop)) {
    return set(flat, prop, dimensionOf(value, vars), (f, v) => withView(f, { [prop]: v }))
  }
  if (viewPoints.includes(prop)) {
    return set(flat, prop, pointsOf(value, vars), (f, v) => withView(f, { [prop]: v }))
  }
  if (viewKeywords.includes(prop)) {
    return withView(flat, { [prop]: textOf(value, vars) })
  }
  if (viewNumbers.includes(prop)) {
    return set(flat, prop, numberOf(value, vars), (f, v) => withView(f, { [prop]: v }))
  }
  if (viewColors.includes(prop)) {
    return set(flat, prop, colorOf(value, vars), (f, v) => withView(f, { [prop]: v }))
  }
  if (passThrough.includes(prop)) {
    return withView(flat, { [prop]: value })
  }
  if (textPassThrough.includes(prop)) {
    return withText(flat, { [prop]: value })
  }
  return Match.value(prop).pipe(
    Match.when("display", () =>
      withView(flat, {
        display: Match.value(textOf(value, vars)).pipe(
          Match.when("none", () => "none"),
          Match.orElse(() => "flex")
        )
      })
    ),
    Match.when("flexWrap", () => withView(flat, { flexWrap: textOf(value, vars) })),
    Match.when("overflow", () =>
      withView(flat, {
        overflow: Match.value(textOf(value, vars)).pipe(
          Match.when("auto", () => "scroll"),
          Match.orElse((keyword) => keyword)
        )
      })
    ),
    Match.whenOr("background", "backgroundColor", () =>
      set(flat, prop, colorOf(value, vars), (f, v) => withView(f, { backgroundColor: v }))
    ),
    Match.when("borderStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => withView(flat, { borderWidth: 0 })),
        Match.orElse((style) => withView(flat, { borderStyle: style }))
      )
    ),
    Match.when("outlineStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => withView(flat, { outlineWidth: 0 })),
        Match.orElse((style) => withView(flat, { outlineStyle: style }))
      )
    ),
    Match.when("outlineColor", () => set(flat, prop, colorOf(value, vars), (f, v) => withView(f, { outlineColor: v }))),
    Match.when("boxShadow", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => withView(flat, { shadowOpacity: 0, elevation: 0 })),
        Match.orElse(() => set(flat, prop, shadowOf(value, vars), (f, v) => withView(f, v)))
      )
    ),
    Match.when("color", () => set(flat, prop, colorOf(value, vars), (f, v) => withText(f, { color: v }))),
    Match.when("fontSize", () => set(flat, prop, pointsOf(value, vars), (f, v) => withText(f, { fontSize: v }))),
    Match.when("fontWeight", () => withText(flat, { fontWeight: textOf(value, vars) })),
    Match.when("fontFamily", () =>
      set(flat, prop, fontFamilyOf(value, vars), (f, v) => withText(f, { fontFamily: v }))
    ),
    Match.when("fontStyle", () => withText(flat, { fontStyle: textOf(value, vars) })),
    Match.when("lineHeight", () =>
      Match.value(isTagged(value, "LineHeight")).pipe(
        Match.when(true, () => ({ ...flat, lineHeightScale: (value as { readonly value: number }).value })),
        Match.orElse(() => set(flat, prop, pointsOf(value, vars), (f, v) => withText(f, { lineHeight: v })))
      )
    ),
    Match.when("letterSpacing", () =>
      set(flat, prop, pointsOf(value, vars), (f, v) => withText(f, { letterSpacing: v }))
    ),
    Match.when("textAlign", () => withText(flat, { textAlign: textOf(value, vars) })),
    Match.when("textTransform", () => withText(flat, { textTransform: textOf(value, vars) })),
    Match.whenOr("textDecoration", "textDecorationLine", () =>
      withText(flat, { textDecorationLine: textOf(value, vars) })
    ),
    Match.when("fontVariantNumeric", () => withText(flat, { fontVariant: [textOf(value, vars)] })),
    Match.orElse(() => drop(flat, prop))
  )
}

const toSlotStyle = (flat: FlatStyle): SlotStyle => ({
  view: Record.filter(flat.view, (v) => v !== undefined),
  text: Record.filter(
    {
      ...flat.text,
      ...Match.value(flat.lineHeightScale).pipe(
        Match.when(undefined, (): Readonly<Record<string, unknown>> => ({})),
        Match.orElse((scale) => ({
          lineHeight: Math.round(scale * ((flat.text["fontSize"] as number | undefined) ?? defaultFontSize))
        }))
      )
    },
    (v) => v !== undefined
  ),
  dropped: flat.dropped
})

export const getNativeStyles = <Slot extends string, P>({
  recipe,
  theme,
  mode,
  props,
  states
}: GetNativeStylesInput & { readonly recipe: Recipe.Recipe<any, Slot, P, any>; readonly props?: NoInfer<P> }): {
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
