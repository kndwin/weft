import type * as Recipe from "@weft/design-system/recipe"
import { Array, Match, Option, Predicate, Record } from "effect"
import { mapCssColorToHex } from "@weft/design-system/color"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "@weft/design-system/resolve"
import { mapVarRefsToValues } from "@weft/design-system/resolve-map"
import { attributeBits } from "../../platform/target/tui.constant.ts"
import type { Attribute, Border } from "../../platform/target/tui.schema.ts"
import type { BoxStyle, FlatStyle, GetTuiStylesInput, SlotStyle } from "./resolve.schema.ts"

type Size = NonNullable<BoxStyle["width"]>

type Flat = FlatStyle

const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/

const getSubstituted = ({
  value,
  vars
}: {
  readonly value: string
  readonly vars: Readonly<Record<string, string>>
}): string => mapVarRefsToValues({ value, vars })

const isTagged = ({ value, tag }: { readonly value: unknown; readonly tag: string }): boolean =>
  Predicate.isObject(value) && (value as { readonly _tag?: unknown })._tag === tag

const getText = ({
  value,
  vars
}: {
  readonly value: unknown
  readonly vars: Readonly<Record<string, string>>
}): string | undefined =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => getSubstituted({ value: s, vars }).trim()),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(
      (v: unknown) => Predicate.isObject(v) && Predicate.isString((v as { readonly value?: unknown }).value),
      (v) => (v as { readonly value: string }).value
    ),
    Match.orElse(() => undefined)
  )

const getColor = ({
  value,
  vars
}: {
  readonly value: unknown
  readonly vars: Readonly<Record<string, string>>
}): Option.Option<string> => {
  const css = getText({ value, vars }) ?? ""
  const mix = css.match(mixPattern)
  if (mix !== null && Number.parseFloat(mix[2] ?? "0") < 50) {
    return Option.none()
  }
  return mapCssColorToHex({ color: mix?.[1] ?? css })
}

const getSize = ({
  value,
  vars
}: {
  readonly value: unknown
  readonly vars: Readonly<Record<string, string>>
}): Option.Option<Size> => {
  if (isTagged({ value, tag: "Px" })) {
    return Option.some<Size>((value as { readonly value: number }).value)
  }
  if (isTagged({ value, tag: "Percent" })) {
    return Option.some<Size>(`${(value as { readonly value: number }).value}%`)
  }
  if (isTagged({ value, tag: "Auto" })) {
    return Option.some<Size>("auto")
  }
  if (isTagged({ value, tag: "NoLimit" })) {
    return Option.none()
  }
  const css = getText({ value, vars }) ?? ""
  return Match.value(css).pipe(
    Match.when("auto", () => Option.some<Size>("auto")),
    Match.when(
      (s) => /^-?\d*\.?\d+%$/.test(s),
      (s) => Option.some<Size>(`${Number.parseFloat(s)}%`)
    ),
    Match.when(
      (s) => /^-?\d*\.?\d+(px)?$/.test(s),
      (s) => Option.some<Size>(Number.parseFloat(s))
    ),
    Match.orElse(() => Option.none())
  )
}

const getNumber = ({
  value,
  vars
}: {
  readonly value: unknown
  readonly vars: Readonly<Record<string, string>>
}): Option.Option<number> => {
  if (
    isTagged({ value, tag: "Opacity" }) ||
    isTagged({ value, tag: "LineHeight" }) ||
    isTagged({ value, tag: "FlexFactor" })
  ) {
    return Option.some((value as { readonly value: number }).value)
  }
  return Option.filter(Option.some(Number.parseFloat(getText({ value, vars }) ?? "")), (n) => !Number.isNaN(n))
}

const sides = {
  padding: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"],
  paddingInline: ["paddingRight", "paddingLeft"],
  paddingBlock: ["paddingTop", "paddingBottom"],
  margin: ["marginTop", "marginRight", "marginBottom", "marginLeft"],
  marginInline: ["marginRight", "marginLeft"],
  marginBlock: ["marginTop", "marginBottom"],
  inset: ["top", "right", "bottom", "left"]
} as const satisfies Readonly<Record<string, ReadonlyArray<keyof BoxStyle>>>

const boxLengths = [
  "gap",
  "rowGap",
  "columnGap",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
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
  "flexBasis"
] as const

const keywords = ["flexDirection", "alignItems", "alignSelf", "justifyContent", "position"] as const

const ignored = [
  "fontSize",
  "fontFamily",
  "lineHeight",
  "overflow",
  "textOverflow",
  "whiteSpace",
  "textAlign",
  "transitionDuration"
]

const empty: Flat = { box: {}, fg: undefined, attributes: [], uppercase: false, half: false, dropped: [] }

const getWithBox = ({ flat, box }: { readonly flat: Flat; readonly box: Flat["box"] }): Flat => ({
  ...flat,
  box: { ...flat.box, ...box }
})

const getWithAttribute = ({
  flat,
  attribute,
  on
}: {
  readonly flat: Flat
  readonly attribute: Attribute
  readonly on: boolean
}): Flat => ({
  ...flat,
  attributes: Match.value(on).pipe(
    Match.when(true, () => Array.dedupe([...flat.attributes, attribute])),
    Match.orElse(() => Array.filter(flat.attributes, (a) => a !== attribute))
  )
})

const getDropped = ({ flat, prop }: { readonly flat: Flat; readonly prop: string }): Flat => ({
  ...flat,
  dropped: Array.dedupe([...flat.dropped, prop])
})

const getApplied = ({
  flat,
  prop,
  value,
  vars
}: {
  readonly flat: Flat
  readonly prop: string
  readonly value: unknown
  readonly vars: Readonly<Record<string, string>>
}): Flat => {
  if (prop in sides) {
    return Option.match(getSize({ value, vars }), {
      onNone: () => getDropped({ flat, prop }),
      onSome: (n) =>
        getWithBox({
          flat,
          box: Record.fromEntries(sides[prop as keyof typeof sides].map((side) => [side, n] as const))
        })
    })
  }
  if ((boxLengths as ReadonlyArray<string>).includes(prop)) {
    return Option.match(getSize({ value, vars }), {
      onNone: () => getDropped({ flat, prop }),
      onSome: (n) => getWithBox({ flat, box: { [prop]: n } })
    })
  }
  if ((keywords as ReadonlyArray<string>).includes(prop)) {
    return getWithBox({ flat, box: { [prop]: getText({ value, vars }) } })
  }
  if (ignored.includes(prop)) {
    return getDropped({ flat, prop })
  }
  return Match.value(prop).pipe(
    Match.when("display", () => getWithBox({ flat, box: { visible: getText({ value, vars }) !== "none" } })),
    Match.whenOr("flexGrow", "flexShrink", () =>
      Option.match(getNumber({ value, vars }), {
        onNone: () => getDropped({ flat, prop }),
        onSome: (n) => getWithBox({ flat, box: { [prop]: n } })
      })
    ),
    Match.when("color", () => ({ ...flat, fg: Option.getOrUndefined(getColor({ value, vars })) })),
    Match.whenOr("background", "backgroundColor", () =>
      getWithBox({ flat, box: { backgroundColor: Option.getOrUndefined(getColor({ value, vars })) } })
    ),
    Match.when("borderColor", () =>
      getWithBox({ flat, box: { borderColor: Option.getOrUndefined(getColor({ value, vars })) } })
    ),
    Match.when("borderWidth", () =>
      getWithBox({
        flat,
        box: {
          border: Option.getOrElse(
            Option.map(getSize({ value, vars }), (n) => n !== 0),
            () => false
          )
        }
      })
    ),
    Match.when("borderStyle", () =>
      getWithBox({ flat, box: { border: getText({ value, vars }) !== "none" && flat.box.border !== false } })
    ),
    Match.when("border", () =>
      Match.value(value as Border).pipe(
        Match.when("half", () => ({ ...getWithBox({ flat, box: { borderStyle: undefined } }), half: true })),
        Match.orElse((border) => ({ ...getWithBox({ flat, box: { borderStyle: border } }), half: false }))
      )
    ),
    Match.when("opacity", () =>
      getWithAttribute({ flat, attribute: "dim", on: Option.getOrElse(getNumber({ value, vars }), () => 1) < 1 })
    ),
    Match.when("fontWeight", () =>
      getWithAttribute({ flat, attribute: "bold", on: Option.getOrElse(getNumber({ value, vars }), () => 400) >= 600 })
    ),
    Match.when("textDecoration", () =>
      getWithAttribute({ flat, attribute: "underline", on: getText({ value, vars }) === "underline" })
    ),
    Match.when("flexWrap", () =>
      getWithBox({
        flat,
        box: {
          flexWrap: Match.value(getText({ value, vars })).pipe(
            Match.when("wrap", () => "wrap"),
            Match.orElse(() => "no-wrap")
          )
        }
      })
    ),
    Match.when("fontStyle", () =>
      getWithAttribute({ flat, attribute: "italic", on: getText({ value, vars }) === "italic" })
    ),
    Match.when("textTransform", () => ({ ...flat, uppercase: getText({ value, vars }) === "uppercase" })),
    Match.when("attributes", () =>
      Array.reduce(value as ReadonlyArray<Attribute>, flat, (acc, attribute) =>
        getWithAttribute({ flat: acc, attribute, on: true })
      )
    ),
    Match.orElse(() => getDropped({ flat, prop }))
  )
}

const getSlotStyle = ({ flat }: { readonly flat: Flat }): SlotStyle => ({
  box: Record.filter(flat.box, (v) => v !== undefined) as BoxStyle,
  text: {
    ...Match.value(flat.fg).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((fg) => ({ fg }))
    ),
    attributes: Array.reduce(flat.attributes, 0, (mask, a) => mask | attributeBits[a as keyof typeof attributeBits])
  },
  attributes: flat.attributes,
  uppercase: flat.uppercase,
  half: flat.half,
  dropped: flat.dropped
})

export const getTuiStyles = <Slot extends string, P>({
  recipe,
  theme,
  mode,
  props,
  states
}: GetTuiStylesInput & { readonly recipe: Recipe.Recipe<any, Slot, P, any>; readonly props?: NoInfer<P> }): {
  readonly [S in Slot]: SlotStyle
} => {
  const vars = getModeVars({
    theme,
    ...Match.value(mode).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((m) => ({ mode: m }))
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
  ) as { readonly [S in Slot]: SlotStyle }
}
