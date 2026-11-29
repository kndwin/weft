import { Array, Match, Predicate, Record } from "effect"
import type { MapDeclToCssInput, MapStyleValueToCssInput } from "./adapter.schema.ts"

type Tagged = { readonly _tag: string } & Readonly<Record<string, any>>

const isTagged = (value: unknown): value is Tagged =>
  Predicate.isObject(value) && Predicate.isString((value as { readonly _tag?: unknown })._tag)

const print = (value: unknown): string =>
  Match.value(value).pipe(
    Match.when(Predicate.isString, (s) => s),
    Match.when(Predicate.isNumber, (n) => String(n)),
    Match.when(isTagged, printTagged),
    Match.orElse(() => String(value))
  )

const printTagged = (value: Tagged): string =>
  Match.value(value._tag).pipe(
    Match.when("Px", () =>
      Match.value(value.value).pipe(
        Match.when(0, () => "0"),
        Match.orElse((n) => `${n}px`)
      )
    ),
    Match.when("Percent", () => `${value.value}%`),
    Match.when("Vh", () => `${value.value}vh`),
    Match.when("Fr", () => `${value.value}fr`),
    Match.when("Auto", () => "auto"),
    Match.when("NoLimit", () => "none"),
    Match.when("Var", () =>
      Match.value(value.fallback).pipe(
        Match.when(undefined, () => `var(--${value.name})`),
        Match.orElse((fallback) => `var(--${value.name}, ${print(fallback)})`)
      )
    ),
    Match.when("Calc", () => `calc(${Array.map(value.value as ReadonlyArray<unknown>, print).join(" ")})`),
    Match.when("Scale", () => `scale(${value.value})`),
    Match.when("Translate", () => `translate(${print(value.x)}, ${print(value.y)})`),
    Match.when("TranslateX", () => `translateX(${print(value.value)})`),
    Match.when("TranslateY", () => `translateY(${print(value.value)})`),
    Match.when("ClipInset", () => `inset(${print(value.value)})`),
    Match.orElse(() => printGrid(value))
  )

const printGrid = (value: Tagged): string =>
  Match.value(value._tag).pipe(
    Match.when("TransitionProperty", () => (value.value as ReadonlyArray<string>).join(", ")),
    Match.when("GridAreas", () =>
      Array.map(value.value as ReadonlyArray<ReadonlyArray<string>>, (row) => `"${row.join(" ")}"`).join(" ")
    ),
    Match.when("GridSpan", () => `span ${value.value}`),
    Match.when("GridLine", () => `${value.start} / ${value.end}`),
    Match.when("GridTemplate", () => Array.map(value.value as ReadonlyArray<unknown>, print).join(" ")),
    Match.when("MinMax", () => `minmax(${print(value.min)}, ${print(value.max)})`),
    Match.when("Min", () => `min(${Array.map(value.value as ReadonlyArray<unknown>, print).join(", ")})`),
    Match.when("Repeat", () => `repeat(${value.count}, ${print(value.value)})`),
    Match.when("ScrollbarColor", () => `${value.thumb} ${value.track}`),
    Match.when(
      "LinearGradient",
      () => `linear-gradient(${[value.direction, ...(value.stops as ReadonlyArray<string>)].join(", ")})`
    ),
    Match.orElse(() => print(value.value))
  )

export const mapStyleValueToCss = ({ value }: MapStyleValueToCssInput): string => print(value)

export const mapDeclToCss = ({ decl }: MapDeclToCssInput): Readonly<Record<string, unknown>> =>
  Record.map(decl, (value) =>
    Match.value(isTagged(value)).pipe(
      Match.when(true, () => print(value)),
      Match.orElse(() => value)
    )
  )
