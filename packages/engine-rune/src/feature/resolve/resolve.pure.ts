import type * as Recipe from "@weft/design-system/recipe"
import { mapCssColorToHex } from "@weft/design-system/color"
import { getModeVars, getSlotDeclarations, getThemeRecipe } from "@weft/design-system/resolve"
import { mapVarRefsToValues } from "@weft/design-system/resolve-map"
import { Array, Match, Option, Predicate, Record } from "effect"
import { pillRadius, remPixels } from "../../platform/target/rune.constant.ts"
import type { Container, Elevation, RuneStyle, Size, Weight } from "../../platform/target/rune.schema.ts"
import type { FlatStyle, GetRuneStylesInput, SlotStyle } from "./resolve.schema.ts"

type Vars = Readonly<Record<string, string>>

const mixPattern = /^color-mix\(in \w+, (.+) (\d+(?:\.\d+)?)%, transparent\)$/
const alphaPattern = /(?:\/\s*([\d.]+%?)|^rgba?\(\s*[^,()]+,[^,()]+,[^,()]+,\s*([\d.]+%?))\s*\)$/
const lengthPattern = /^(-?\d*\.?\d+)(px|rem)?$/
const shadowPattern = /^(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?(?:\s+(-?[\d.]+)(?:px)?)?\s+(.+)$/
const monoPattern = /mono|menlo|consolas|courier/i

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

const isAuto = (value: unknown, vars: Vars): boolean =>
  isTagged(value, "Auto") || isTagged(value, "NoLimit") || ["auto", "none"].includes(textOf(value, vars))

const sizeOf = (value: unknown, vars: Vars): Option.Option<Size> =>
  Option.orElse(
    Option.map(percentOf(value, vars), (percent): Size =>
      Match.value(percent).pipe(
        Match.when(100, (): Size => "full"),
        Match.orElse((p): Size => `${p}%`)
      )
    ),
    () => pointsOf(value, vars)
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

const withAlpha = (hex: string, alpha: number): `#${string}` =>
  Match.value(alpha >= 1).pipe(
    Match.when(true, (): `#${string}` => hex as `#${string}`),
    Match.orElse(
      (): `#${string}` =>
        `${hex as `#${string}`}${Math.round(Math.max(0, alpha) * 255)
          .toString(16)
          .padStart(2, "0")}`
    )
  )

const colorOf = (value: unknown, vars: Vars): Option.Option<`#${string}`> => {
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

const weightOf = (value: unknown, vars: Vars): Option.Option<Weight> => {
  const css = textOf(value, vars)
  const weight = Match.value(css).pipe(
    Match.when("normal", () => 400),
    Match.when("bold", () => 700),
    Match.orElse((s) => Number.parseFloat(s))
  )
  return Match.value(weight).pipe(
    Match.when(Number.isNaN, () => Option.none()),
    Match.when(
      (w) => w < 450,
      (): Option.Option<Weight> => Option.some("regular")
    ),
    Match.when(
      (w) => w < 550,
      (): Option.Option<Weight> => Option.some("medium")
    ),
    Match.when(
      (w) => w < 650,
      (): Option.Option<Weight> => Option.some("semibold")
    ),
    Match.orElse((): Option.Option<Weight> => Option.some("bold"))
  )
}

const elevationOf = (value: unknown, vars: Vars): Option.Option<Elevation> => {
  const css =
    textOf(value, vars)
      .split(/,(?![^(]*\))/)[0]
      ?.trim() ?? ""
  const match = css.match(shadowPattern)
  if (match === null) {
    return Option.none()
  }
  const blur = Number.parseFloat(match[3] ?? "0")
  return Option.some(
    Match.value(blur).pipe(
      Match.when(
        (b) => b <= 4,
        (): Elevation => "raised"
      ),
      Match.when(
        (b) => b <= 12,
        (): Elevation => "md"
      ),
      Match.when(
        (b) => b <= 24,
        (): Elevation => "floating"
      ),
      Match.orElse((): Elevation => "overlay")
    )
  )
}

const keywordOf = <A extends string>(
  value: unknown,
  vars: Vars,
  table: Readonly<Record<string, A>>
): Option.Option<A> => Record.get(table, textOf(value, vars))

const alignments = {
  "flex-start": "start",
  start: "start",
  center: "center",
  "flex-end": "end",
  end: "end",
  stretch: "stretch"
} as const

const justifications = {
  "flex-start": "start",
  start: "start",
  center: "center",
  "flex-end": "end",
  end: "end",
  "space-between": "between",
  "space-around": "around",
  "space-evenly": "evenly"
} as const

const textAlignments = { left: "start", start: "start", center: "center", right: "end", end: "end" } as const

const cursors = {
  default: "default",
  pointer: "pointer",
  text: "text",
  grab: "grab",
  grabbing: "grabbing",
  "not-allowed": "notAllowed",
  move: "move"
} as const

const scrolls = { overflow: "y", overflowY: "y", overflowX: "x" } as const

const keywords: Readonly<Record<string, readonly [Readonly<Record<string, string>>, keyof RuneStyle]>> = {
  alignItems: [alignments, "align"],
  justifyContent: [justifications, "justify"],
  textAlign: [textAlignments, "textAlign"],
  cursor: [cursors, "cursor"]
}

const colors: Readonly<Record<string, keyof RuneStyle>> = {
  background: "fill",
  backgroundColor: "fill",
  borderColor: "borderColor",
  color: "color"
}

const spacing: Readonly<Record<string, keyof RuneStyle>> = {
  padding: "pad",
  paddingInline: "px",
  paddingBlock: "py",
  paddingTop: "pt",
  paddingRight: "pr",
  paddingBottom: "pb",
  paddingLeft: "pl",
  gap: "gap",
  rowGap: "gap",
  columnGap: "gap",
  minWidth: "minW",
  maxWidth: "maxW",
  minHeight: "minH",
  maxHeight: "maxH",
  borderWidth: "border",
  fontSize: "size"
}

const sizes: Readonly<Record<string, keyof RuneStyle>> = { width: "w", height: "h" }

const passThrough = [
  "font",
  "fill",
  "radius",
  "shadow",
  "pressScale",
  "lines",
  "truncate",
  "selectable",
  "enter",
  "exit",
  "layout"
]

const empty: FlatStyle = { style: {}, display: undefined, direction: undefined, dropped: [] }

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

const applyProp = (flat: FlatStyle, prop: string, value: unknown, vars: Vars): FlatStyle => {
  if (passThrough.includes(prop)) {
    return withStyle(flat, { [prop]: value })
  }
  if (prop in spacing) {
    return set(flat, prop, pointsOf(value, vars), spacing[prop] ?? prop)
  }
  if (prop in sizes) {
    return Match.value(isAuto(value, vars)).pipe(
      Match.when(true, () => flat),
      Match.orElse(() => set(flat, prop, sizeOf(value, vars), sizes[prop] ?? prop))
    )
  }
  if (prop in colors) {
    return set(flat, prop, colorOf(value, vars), colors[prop] ?? prop)
  }
  const keyword = keywords[prop]
  if (keyword !== undefined) {
    return set(flat, prop, keywordOf(value, vars, keyword[0]), keyword[1])
  }
  if (prop in scrolls) {
    return Match.value(textOf(value, vars)).pipe(
      Match.when("hidden", () => withStyle(flat, { clip: true })),
      Match.whenOr("auto", "scroll", () =>
        withStyle(flat, {
          scroll: Match.value(flat.style["scroll"]).pipe(
            Match.when(undefined, () => scrolls[prop as keyof typeof scrolls]),
            Match.orElse(() => "xy")
          )
        })
      ),
      Match.when("visible", () => flat),
      Match.orElse(() => drop(flat, prop))
    )
  }
  return Match.value(prop).pipe(
    Match.when("display", () => ({ ...flat, display: textOf(value, vars) })),
    Match.when("flexDirection", () => ({ ...flat, direction: textOf(value, vars) })),
    Match.when("flexGrow", () => set(flat, prop, numberOf(value, vars), "grow")),
    Match.when("flexShrink", () =>
      set(
        flat,
        prop,
        Option.map(numberOf(value, vars), (n) => n > 0),
        "shrink"
      )
    ),
    Match.when("aspectRatio", () => set(flat, prop, numberOf(value, vars), "aspect")),
    Match.when("opacity", () => set(flat, prop, numberOf(value, vars), "opacity")),
    Match.when("flexWrap", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("wrap", () => withStyle(flat, { wrap: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("whiteSpace", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.whenOr("nowrap", "pre", () => withStyle(flat, { wrap: "none" })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("textOverflow", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("ellipsis", () => withStyle(flat, { truncate: true })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("userSelect", () =>
      withStyle(flat, {
        selectable: Match.value(textOf(value, vars)).pipe(
          Match.when("none", () => false),
          Match.orElse(() => true)
        )
      })
    ),
    Match.when("borderStyle", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => withStyle(flat, { border: 0 })),
        Match.orElse(() => flat)
      )
    ),
    Match.when("borderRadius", () =>
      set(
        flat,
        prop,
        Option.map(pointsOf(value, vars), (radius) =>
          Match.value(radius >= pillRadius).pipe(
            Match.when(true, () => "full"),
            Match.orElse(() => radius)
          )
        ),
        "radius"
      )
    ),
    Match.when("boxShadow", () =>
      Match.value(textOf(value, vars)).pipe(
        Match.when("none", () => flat),
        Match.orElse(() => set(flat, prop, elevationOf(value, vars), "shadow"))
      )
    ),
    Match.when("fontWeight", () => set(flat, prop, weightOf(value, vars), "weight")),
    Match.when("fontFamily", () =>
      Match.value(monoPattern.test(textOf(value, vars))).pipe(
        Match.when(true, () => withStyle(flat, { font: "mono" })),
        Match.orElse(() => drop(flat, prop))
      )
    ),
    Match.orElse(() => drop(flat, prop))
  )
}

const containerOf = (flat: FlatStyle): Container =>
  Match.value(flat.direction).pipe(
    Match.whenOr("column", "column-reverse", (): Container => "col"),
    Match.whenOr("row", "row-reverse", (): Container => "row"),
    Match.orElse(() =>
      Match.value(flat.display).pipe(
        Match.whenOr("flex", "inline-flex", (): Container => "row"),
        Match.orElse((): Container => "box")
      )
    )
  )

const toSlotStyle = (flat: FlatStyle): SlotStyle => ({
  style: Record.filter(flat.style, (v) => v !== undefined) as RuneStyle,
  container: containerOf(flat),
  dropped: Match.value(flat.display).pipe(
    Match.when("none", () => Array.dedupe([...flat.dropped, "display"])),
    Match.orElse(() => flat.dropped)
  )
})

export const getRuneStyles = <Slot extends string, P>({
  recipe,
  theme,
  mode,
  props,
  states
}: GetRuneStylesInput & { readonly recipe: Recipe.Recipe<any, Slot, P, any>; readonly props?: NoInfer<P> }): {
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
