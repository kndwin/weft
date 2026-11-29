import type * as Recipe from "@weft/design-system/Recipe"
import { Array, Match, Option, Predicate, Record } from "effect"
import { mapCssColorToHex } from "../../platform/color/color.pure.map.ts"
import { attributeBits } from "../../platform/target/tui.constant.ts"
import type { Attribute, Border } from "../../platform/target/tui.schema.ts"
import type { BoxStyle, FlatStyle, GetTuiStylesInput, SlotStyle } from "./resolve.schema.ts"

type Decl = Readonly<Record<string, unknown>>
type Rule = Decl & { readonly states?: Readonly<Record<string, Decl>> }
type Size = NonNullable<BoxStyle["width"]>

type Flat = FlatStyle

const varPattern = /var\((--[\w-]+)\)/g
const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/

const substitute = (value: string, vars: Readonly<Record<string, string>>): string => {
  const next = value.replaceAll(varPattern, (_match, name: string) => vars[name] ?? "")
  return Match.value(next === value).pipe(
    Match.when(true, () => next),
    Match.orElse(() => substitute(next, vars))
  )
}

const isTagged = (value: unknown, tag: string): value is Readonly<Record<string, unknown>> =>
  Predicate.isObject(value) && (value as { readonly _tag?: unknown })._tag === tag

const textOf = (value: unknown, vars: Readonly<Record<string, string>>): string | undefined =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => substitute(s, vars).trim()),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(
      (v: unknown) => Predicate.isObject(v) && Predicate.isString((v as { readonly value?: unknown }).value),
      (v) => (v as { readonly value: string }).value
    ),
    Match.orElse(() => undefined)
  )

const colorOf = (value: unknown, vars: Readonly<Record<string, string>>): Option.Option<string> => {
  const css = textOf(value, vars) ?? ""
  const mix = css.match(mixPattern)
  if (mix !== null && Number.parseFloat(mix[2] ?? "0") < 50) return Option.none()
  return mapCssColorToHex({ color: mix?.[1] ?? css })
}

const sizeOf = (value: unknown, vars: Readonly<Record<string, string>>): Option.Option<Size> => {
  if (isTagged(value, "Px")) return Option.some<Size>((value as { readonly value: number }).value)
  if (isTagged(value, "Percent")) return Option.some<Size>(`${(value as { readonly value: number }).value}%`)
  if (isTagged(value, "Auto")) return Option.some<Size>("auto")
  if (isTagged(value, "NoLimit")) return Option.none()
  const css = textOf(value, vars) ?? ""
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

const numberOf = (value: unknown, vars: Readonly<Record<string, string>>): Option.Option<number> => {
  if (isTagged(value, "Opacity") || isTagged(value, "LineHeight") || isTagged(value, "FlexFactor"))
    return Option.some((value as { readonly value: number }).value)
  return Option.filter(Option.some(Number.parseFloat(textOf(value, vars) ?? "")), (n) => !Number.isNaN(n))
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

const empty: Flat = { box: {}, fg: undefined, attributes: [], uppercase: false, dropped: [] }

const withBox = (flat: Flat, box: Flat["box"]): Flat => ({ ...flat, box: { ...flat.box, ...box } })

const withAttribute = (flat: Flat, attribute: Attribute, on: boolean): Flat => ({
  ...flat,
  attributes: Match.value(on).pipe(
    Match.when(true, () => Array.dedupe([...flat.attributes, attribute])),
    Match.orElse(() => Array.filter(flat.attributes, (a) => a !== attribute))
  )
})

const drop = (flat: Flat, prop: string): Flat => ({ ...flat, dropped: Array.dedupe([...flat.dropped, prop]) })

const applyProp = (flat: Flat, prop: string, value: unknown, vars: Readonly<Record<string, string>>): Flat => {
  if (prop in sides)
    return Option.match(sizeOf(value, vars), {
      onNone: () => drop(flat, prop),
      onSome: (n) =>
        withBox(flat, Record.fromEntries(sides[prop as keyof typeof sides].map((side) => [side, n] as const)))
    })
  if ((boxLengths as ReadonlyArray<string>).includes(prop))
    return Option.match(sizeOf(value, vars), {
      onNone: () => drop(flat, prop),
      onSome: (n) => withBox(flat, { [prop]: n })
    })
  if ((keywords as ReadonlyArray<string>).includes(prop)) return withBox(flat, { [prop]: textOf(value, vars) })
  if (ignored.includes(prop)) return drop(flat, prop)
  return Match.value(prop).pipe(
    Match.when("display", () => withBox(flat, { visible: textOf(value, vars) !== "none" })),
    Match.whenOr("flexGrow", "flexShrink", () =>
      Option.match(numberOf(value, vars), {
        onNone: () => drop(flat, prop),
        onSome: (n) => withBox(flat, { [prop]: n })
      })
    ),
    Match.when("color", () => ({ ...flat, fg: Option.getOrUndefined(colorOf(value, vars)) })),
    Match.whenOr("background", "backgroundColor", () =>
      withBox(flat, { backgroundColor: Option.getOrUndefined(colorOf(value, vars)) })
    ),
    Match.when("borderColor", () => withBox(flat, { borderColor: Option.getOrUndefined(colorOf(value, vars)) })),
    Match.when("borderWidth", () =>
      withBox(flat, {
        border: Option.getOrElse(
          Option.map(sizeOf(value, vars), (n) => n !== 0),
          () => false
        )
      })
    ),
    Match.when("borderStyle", () =>
      withBox(flat, { border: textOf(value, vars) !== "none" && flat.box.border !== false })
    ),
    Match.when("border", () => withBox(flat, { borderStyle: value as Border })),
    Match.when("opacity", () => withAttribute(flat, "dim", Option.getOrElse(numberOf(value, vars), () => 1) < 1)),
    Match.when("fontWeight", () =>
      withAttribute(flat, "bold", Option.getOrElse(numberOf(value, vars), () => 400) >= 600)
    ),
    Match.when("textDecoration", () => withAttribute(flat, "underline", textOf(value, vars) === "underline")),
    Match.when("flexWrap", () =>
      withBox(flat, {
        flexWrap: Match.value(textOf(value, vars)).pipe(
          Match.when("wrap", () => "wrap"),
          Match.orElse(() => "no-wrap")
        )
      })
    ),
    Match.when("fontStyle", () => withAttribute(flat, "italic", textOf(value, vars) === "italic")),
    Match.when("textTransform", () => ({ ...flat, uppercase: textOf(value, vars) === "uppercase" })),
    Match.when("attributes", () =>
      Array.reduce(value as ReadonlyArray<Attribute>, flat, (acc, attribute) => withAttribute(acc, attribute, true))
    ),
    Match.orElse(() => drop(flat, prop))
  )
}

const applyDecl = (flat: Flat, decl: Decl, vars: Readonly<Record<string, string>>): Flat =>
  Array.reduce(Record.toEntries(decl), flat, (acc, [prop, value]) => applyProp(acc, prop, value, vars))

const applyRule = (
  flat: Flat,
  rule: Rule | undefined,
  states: Readonly<Record<string, boolean>>,
  vars: Readonly<Record<string, string>>
): Flat => {
  if (rule === undefined) return flat
  const { states: stateRules, media: _media, ...decl } = rule as Rule & { readonly media?: unknown }
  const active = Record.toEntries(stateRules ?? {}).filter(([state]) => states[state] === true)
  return Array.reduce(active, applyDecl(flat, decl, vars), (acc, [, stateDecl]) => applyDecl(acc, stateDecl, vars))
}

const variantKey = (variant: Recipe.Definition["variants"][string], value: unknown): string =>
  String(value ?? variant.default)

const rulesFor = (def: Recipe.Definition, slot: string, props: Readonly<Record<string, unknown>>) => {
  const variantRules = Record.toEntries(def.variants).map(
    ([name, variant]) =>
      (variant.styles as Readonly<Record<string, Readonly<Record<string, Rule>> | undefined>>)[
        variantKey(variant, props[name])
      ]?.[slot]
  )
  const compoundRules = def.compound
    .filter((c) =>
      Record.toEntries(c.when).every(
        ([name, value]) => String(props[name] ?? def.variants[name]?.default) === String(value)
      )
    )
    .map((c) => c[slot] as Rule | undefined)
  return [def.base[slot] as Rule | undefined, ...variantRules, ...compoundRules]
}

const toSlotStyle = (flat: Flat): SlotStyle => ({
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
  const def = recipe as unknown as Recipe.Definition
  const vars = {
    ...theme.vars.base,
    ...Match.value(mode).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((m) => theme.vars.modes[m] ?? {})
    )
  }
  const active = states ?? {}
  const given = (props ?? {}) as Readonly<Record<string, unknown>>
  return Record.fromEntries(
    def.slots.map((slot) => [
      slot,
      toSlotStyle(Array.reduce(rulesFor(def, slot, given), empty, (flat, rule) => applyRule(flat, rule, active, vars)))
    ])
  ) as { readonly [S in Slot]: SlotStyle }
}
