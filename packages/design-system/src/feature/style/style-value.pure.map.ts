import { Match, Record } from "effect"
import { isStyleValue } from "./style-value.pure.predicate.ts"
import type { Length, MapDeclToCssInput, MapStyleValueToCssInput, StyleValue } from "./style-value.schema.ts"

const mapLength = (length: Length): string =>
  Match.value(length.unit).pipe(
    Match.when("auto", () => "auto"),
    Match.when("percent", () => `${length.value}%`),
    Match.when("px", () =>
      Match.value(length.value).pipe(
        Match.when(0, () => "0"),
        Match.orElse((n) => `${n}px`)
      )
    ),
    Match.exhaustive
  )

export const mapStyleValueToCss = ({ value }: MapStyleValueToCssInput): string =>
  Match.value(value).pipe(
    Match.tag("Keyword", ({ value: keyword }) => keyword),
    Match.tag("Length", mapLength),
    Match.tag("Opacity", ({ value: n }) => String(n)),
    Match.tag("LineHeight", ({ value: n }) => String(n)),
    Match.exhaustive
  )

export const mapDeclToCss = ({ decl }: MapDeclToCssInput): Readonly<Record<string, unknown>> =>
  Record.map(decl, (value) =>
    Match.value(isStyleValue({ value })).pipe(
      Match.when(true, () => mapStyleValueToCss({ value: value as StyleValue })),
      Match.orElse(() => value)
    )
  )
