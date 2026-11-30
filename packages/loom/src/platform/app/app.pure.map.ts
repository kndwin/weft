import { Match } from "effect"
import type { MapWidthInput } from "./app.schema.ts"

export const mapWidthToCss = ({ width }: MapWidthInput): string =>
  Match.value(width).pipe(
    Match.when("phone", () => "390px"),
    Match.when("tablet", () => "820px"),
    Match.when("desktop", () => "1280px"),
    Match.when(
      (value: string) => /^\d+$/.test(value),
      (value) => `${value}px`
    ),
    Match.orElse(() => "100%")
  )
