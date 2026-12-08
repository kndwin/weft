import { Match } from "effect"
import type { MapTerminalTextToRunsInput, TerminalRun } from "./terminal.schema.ts"

const halves: Readonly<Record<string, string>> = { "▄": "top", "▀": "bottom", "▐": "left", "▌": "right" }
const quadrants: Readonly<Record<string, string>> = {
  "▗": "right bottom",
  "▖": "left bottom",
  "▝": "right top",
  "▘": "left top"
}
const blockPattern = /([▄▀▐▌▗▖▝▘])/u

const mapGlyphToCss = ({
  glyph,
  fg,
  bg
}: {
  readonly glyph: string
  readonly fg: string
  readonly bg: string
}): string | undefined =>
  Match.value(glyph).pipe(
    Match.when(
      (g) => g in halves,
      (g) => `background:linear-gradient(to ${halves[g]},${fg} 50%,${bg} 50%)`
    ),
    Match.when(
      (g) => g in quadrants,
      (g) =>
        `background-color:${bg};background-image:linear-gradient(${fg},${fg});background-size:50% 50%;background-repeat:no-repeat;background-position:${quadrants[g]}`
    ),
    Match.orElse(() => undefined)
  )

export const mapTerminalTextToRuns = ({ text, fg, bg }: MapTerminalTextToRunsInput): ReadonlyArray<TerminalRun> =>
  text
    .split(blockPattern)
    .filter((part) => part !== "")
    .flatMap((part) =>
      Match.value(mapGlyphToCss({ glyph: part, fg, bg })).pipe(
        Match.when(undefined, () => [{ text: part }]),
        Match.orElse((block) => [{ text: " ", block }])
      )
    )
