import type { StyleValue } from "@weft/design-system/StyleSchema"
import { isStyleValue } from "@weft/design-system/StylePredicate"
import { Match, Record } from "effect"
import type { MapDeclToCssInput, MapStyleValueToCssInput } from "./adapter.schema.ts"

export const mapStyleValueToCss = ({ value }: MapStyleValueToCssInput): string =>
  Match.value(value as StyleValue).pipe(
    Match.tag("Px", ({ value: n }) =>
      Match.value(n).pipe(
        Match.when(0, () => "0"),
        Match.orElse(() => `${n}px`)
      )
    ),
    Match.tag("Percent", ({ value: n }) => `${n}%`),
    Match.tag("Auto", () => "auto"),
    Match.tag("NoLimit", () => "none"),
    Match.tag("Opacity", "LineHeight", "FlexFactor", ({ value: n }) => String(n)),
    Match.orElse((keyword) => (keyword as { readonly value: string }).value)
  )

export const mapDeclToCss = ({ decl }: MapDeclToCssInput): Readonly<Record<string, unknown>> =>
  Record.map(decl, (value) =>
    Match.value(isStyleValue({ value })).pipe(
      Match.when(true, () => mapStyleValueToCss({ value })),
      Match.orElse(() => value)
    )
  )
