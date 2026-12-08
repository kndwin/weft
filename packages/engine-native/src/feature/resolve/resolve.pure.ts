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

const isTagged = ({ value, tag }: { readonly value: unknown; readonly tag: string }): boolean =>
  Predicate.isObject(value) && (value as { readonly _tag?: unknown })._tag === tag

const getText = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): string | undefined =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => mapVarRefsToValues({ value: s, vars }).trim()),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(
      (v: unknown) => Predicate.isObject(v) && Predicate.isString((v as { readonly value?: unknown }).value),
      (v) => (v as { readonly value: string }).value
    ),
    Match.orElse(() => undefined)
  )

const getPixels = ({ css }: { readonly css: string }): Option.Option<number> =>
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

const getDimension = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<Dimension> => {
  if (isTagged({ value, tag: "Px" })) {
    return Option.some((value as { readonly value: number }).value)
  }
  if (isTagged({ value, tag: "Percent" })) {
    return Option.some(`${(value as { readonly value: number }).value}%` as const)
  }
  if (isTagged({ value, tag: "Auto" })) {
    return Option.some("auto" as const)
  }
  if (isTagged({ value, tag: "NoLimit" })) {
    return Option.none()
  }
  const css = getText({ value, vars }) ?? ""
  return Match.value(css).pipe(
    Match.when("auto", () => Option.some<Dimension>("auto")),
    Match.when(
      (s) => /^-?\d*\.?\d+%$/.test(s),
      (s) => Option.some<Dimension>(`${Number.parseFloat(s)}%`)
    ),
    Match.orElse((s) => getPixels({ css: s }))
  )
}

const getPoints = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<number> =>
  Option.filter(getDimension({ value, vars }), Predicate.isNumber)

const getNumber = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<number> => {
  if (
    isTagged({ value, tag: "Opacity" }) ||
    isTagged({ value, tag: "LineHeight" }) ||
    isTagged({ value, tag: "FlexFactor" })
  ) {
    return Option.some((value as { readonly value: number }).value)
  }
  return Option.filter(Option.some(Number.parseFloat(getText({ value, vars }) ?? "")), (n) => !Number.isNaN(n))
}

const getAlpha = ({ css }: { readonly css: string }): number =>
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

const getHexWithAlpha = ({ hex, alpha }: { readonly hex: string; readonly alpha: number }): string =>
  Match.value(alpha >= 1).pipe(
    Match.when(true, () => hex),
    Match.orElse(
      () =>
        `${hex}${Math.round(Math.max(0, alpha) * 255)
          .toString(16)
          .padStart(2, "0")}`
    )
  )

const getCssColor = ({ css }: { readonly css: string }): Option.Option<string> => {
  if (css === "transparent") {
    return Option.some("transparent")
  }
  const mix = css.match(mixPattern)
  if (mix !== null) {
    return Option.map(mapCssColorToHex({ color: mix[1] ?? "" }), (hex) =>
      getHexWithAlpha({ hex, alpha: Number.parseFloat(mix[2] ?? "100") / 100 })
    )
  }
  return Option.map(mapCssColorToHex({ color: css }), (hex) => getHexWithAlpha({ hex, alpha: getAlpha({ css }) }))
}

const getColor = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<string> =>
  getCssColor({ css: getText({ value, vars }) ?? "" })

const getShadow = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<Shadow> => {
  const css = (getText({ value, vars }) ?? "").split(/,(?![^(]*\))/)[0]?.trim() ?? ""
  const match = css.match(shadowPattern)
  if (match === null) {
    return Option.none()
  }
  const [, x = "0", y = "0", blur = "0", , color = ""] = match
  return Option.map(mapCssColorToHex({ color }), (hex) => ({
    shadowColor: hex,
    shadowOffset: { width: Number.parseFloat(x), height: Number.parseFloat(y) },
    shadowOpacity: getAlpha({ css: color }),
    shadowRadius: Number.parseFloat(blur),
    elevation: Math.max(1, Math.round((Number.parseFloat(y) + Number.parseFloat(blur)) / 2))
  }))
}

const getFontFamily = ({ value, vars }: { readonly value: unknown; readonly vars: Vars }): Option.Option<string> =>
  Option.filter(
    Option.some(
      (getText({ value, vars }) ?? "")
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

const getWithView = ({ flat, view }: { readonly flat: FlatStyle; readonly view: FlatStyle["view"] }): FlatStyle => ({
  ...flat,
  view: { ...flat.view, ...view }
})

const getWithText = ({ flat, text }: { readonly flat: FlatStyle; readonly text: FlatStyle["text"] }): FlatStyle => ({
  ...flat,
  text: { ...flat.text, ...text }
})

const getDropped = ({ flat, prop }: { readonly flat: FlatStyle; readonly prop: string }): FlatStyle => ({
  ...flat,
  dropped: Array.dedupe([...flat.dropped, prop])
})

const getPlaced = <A>({
  flat,
  prop,
  option,
  place
}: {
  readonly flat: FlatStyle
  readonly prop: string
  readonly option: Option.Option<A>
  readonly place: (flat: FlatStyle, value: A) => FlatStyle
}): FlatStyle =>
  Option.match(option, {
    onNone: () => getDropped({ flat, prop }),
    onSome: (value) => place(flat, value)
  })

const getApplied = ({
  flat,
  prop,
  value,
  vars
}: {
  readonly flat: FlatStyle
  readonly prop: string
  readonly value: unknown
  readonly vars: Vars
}): FlatStyle => {
  if (viewDimensions.includes(prop)) {
    return getPlaced({
      flat,
      prop,
      option: getDimension({ value, vars }),
      place: (f, v) => getWithView({ flat: f, view: { [prop]: v } })
    })
  }
  if (viewPoints.includes(prop)) {
    return getPlaced({
      flat,
      prop,
      option: getPoints({ value, vars }),
      place: (f, v) => getWithView({ flat: f, view: { [prop]: v } })
    })
  }
  if (viewKeywords.includes(prop)) {
    return getWithView({ flat, view: { [prop]: getText({ value, vars }) } })
  }
  if (viewNumbers.includes(prop)) {
    return getPlaced({
      flat,
      prop,
      option: getNumber({ value, vars }),
      place: (f, v) => getWithView({ flat: f, view: { [prop]: v } })
    })
  }
  if (viewColors.includes(prop)) {
    return getPlaced({
      flat,
      prop,
      option: getColor({ value, vars }),
      place: (f, v) => getWithView({ flat: f, view: { [prop]: v } })
    })
  }
  if (passThrough.includes(prop)) {
    return getWithView({ flat, view: { [prop]: value } })
  }
  if (textPassThrough.includes(prop)) {
    return getWithText({ flat, text: { [prop]: value } })
  }
  return Match.value(prop).pipe(
    Match.when("display", () =>
      getWithView({
        flat,
        view: {
          display: Match.value(getText({ value, vars })).pipe(
            Match.when("none", () => "none"),
            Match.orElse(() => "flex")
          )
        }
      })
    ),
    Match.when("flexWrap", () => getWithView({ flat, view: { flexWrap: getText({ value, vars }) } })),
    Match.when("overflow", () =>
      getWithView({
        flat,
        view: {
          overflow: Match.value(getText({ value, vars })).pipe(
            Match.when("auto", () => "scroll"),
            Match.orElse((keyword) => keyword)
          )
        }
      })
    ),
    Match.whenOr("background", "backgroundColor", () =>
      getPlaced({
        flat,
        prop,
        option: getColor({ value, vars }),
        place: (f, v) => getWithView({ flat: f, view: { backgroundColor: v } })
      })
    ),
    Match.when("borderStyle", () =>
      Match.value(getText({ value, vars })).pipe(
        Match.when("none", () => getWithView({ flat, view: { borderWidth: 0 } })),
        Match.orElse((style) => getWithView({ flat, view: { borderStyle: style } }))
      )
    ),
    Match.when("outlineStyle", () =>
      Match.value(getText({ value, vars })).pipe(
        Match.when("none", () => getWithView({ flat, view: { outlineWidth: 0 } })),
        Match.orElse((style) => getWithView({ flat, view: { outlineStyle: style } }))
      )
    ),
    Match.when("outlineColor", () =>
      getPlaced({
        flat,
        prop,
        option: getColor({ value, vars }),
        place: (f, v) => getWithView({ flat: f, view: { outlineColor: v } })
      })
    ),
    Match.when("boxShadow", () =>
      Match.value(getText({ value, vars })).pipe(
        Match.when("none", () => getWithView({ flat, view: { shadowOpacity: 0, elevation: 0 } })),
        Match.orElse(() =>
          getPlaced({
            flat,
            prop,
            option: getShadow({ value, vars }),
            place: (f, v) => getWithView({ flat: f, view: v })
          })
        )
      )
    ),
    Match.when("color", () =>
      getPlaced({
        flat,
        prop,
        option: getColor({ value, vars }),
        place: (f, v) => getWithText({ flat: f, text: { color: v } })
      })
    ),
    Match.when("fontSize", () =>
      getPlaced({
        flat,
        prop,
        option: getPoints({ value, vars }),
        place: (f, v) => getWithText({ flat: f, text: { fontSize: v } })
      })
    ),
    Match.when("fontWeight", () => getWithText({ flat, text: { fontWeight: getText({ value, vars }) } })),
    Match.when("fontFamily", () =>
      getPlaced({
        flat,
        prop,
        option: getFontFamily({ value, vars }),
        place: (f, v) => getWithText({ flat: f, text: { fontFamily: v } })
      })
    ),
    Match.when("fontStyle", () => getWithText({ flat, text: { fontStyle: getText({ value, vars }) } })),
    Match.when("lineHeight", () =>
      Match.value(isTagged({ value, tag: "LineHeight" })).pipe(
        Match.when(true, () => ({ ...flat, lineHeightScale: (value as { readonly value: number }).value })),
        Match.orElse(() =>
          getPlaced({
            flat,
            prop,
            option: getPoints({ value, vars }),
            place: (f, v) => getWithText({ flat: f, text: { lineHeight: v } })
          })
        )
      )
    ),
    Match.when("letterSpacing", () =>
      getPlaced({
        flat,
        prop,
        option: getPoints({ value, vars }),
        place: (f, v) => getWithText({ flat: f, text: { letterSpacing: v } })
      })
    ),
    Match.when("textAlign", () => getWithText({ flat, text: { textAlign: getText({ value, vars }) } })),
    Match.when("textTransform", () => getWithText({ flat, text: { textTransform: getText({ value, vars }) } })),
    Match.whenOr("textDecoration", "textDecorationLine", () =>
      getWithText({ flat, text: { textDecorationLine: getText({ value, vars }) } })
    ),
    Match.when("fontVariantNumeric", () => getWithText({ flat, text: { fontVariant: [getText({ value, vars })] } })),
    Match.orElse(() => getDropped({ flat, prop }))
  )
}

const getSlotStyle = ({ flat }: { readonly flat: FlatStyle }): SlotStyle => ({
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
      getSlotStyle({
        flat: Array.reduce(entries, empty, (flat, [prop, value]) => getApplied({ flat, prop, value, vars }))
      })
    ])
  ) as unknown as { readonly [S in Slot]: SlotStyle }
}
