import { UiSchema } from "@effect/ui"
import { OpenTui } from "@effect/ui-opentui"
import { OpenTuiTest } from "@effect/ui-opentui/testing"
import { assert, describe, expect, it } from "@effect/vitest"
import { ButtonTui } from "@weft/components/button-tui"
import { TextTui } from "@weft/components/text-tui"
import { mapCssColorToHex } from "@weft/engine-tui/Color"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Effect, Match, Option, Schema } from "effect"

const look = { theme: shadcnTui, mode: "dark" }
const background = Option.getOrElse(
  mapCssColorToHex({ color: shadcnTui.vars.modes.dark?.["--color-surface"] ?? "" }),
  () => "#000000"
)

const Gallery = OpenTui.component({
  name: "Gallery",
  model: Schema.Struct({}),
  message: UiSchema.TaggedEnum({ Noop: {} })
}).make({
  init: () => ({}),
  update: { Noop: ($) => $.model },
  view: (h) =>
    h.box
      .style({ flexDirection: "column", gap: 1, padding: 1, backgroundColor: background })
      .children(
        h.box
          .style({ flexDirection: "column" })
          .children(
            TextTui(h, look, { size: "4", weight: "semibold", children: "Weft, in a terminal" }),
            TextTui(h, look, { tone: "muted", children: "The same recipes as the web, resolved by @weft/engine-tui." })
          ),
        h.box
          .style({ flexDirection: "row", gap: 1 })
          .children(
            ButtonTui(h, look, { tone: "primary", label: "Save" }),
            ButtonTui(h, look, { tone: "neutral", label: "Cancel", focused: true }),
            ButtonTui(h, look, { tone: "danger", label: "Delete" }),
            ButtonTui(h, look, { tone: "ghost", label: "More" }),
            ButtonTui(h, look, { tone: "neutral", label: "Disabled", disabled: true })
          ),
        TextTui(h, look, { size: "1", tone: "accent", caps: true, children: "caps, accent" })
      )
})

const hexOf = (rgba: { readonly r: number; readonly g: number; readonly b: number; readonly a: number }) =>
  `#${[rgba.r, rgba.g, rgba.b]
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`

describe("Text and Button in a terminal", () => {
  it.effect("render from their recipes through the terminal theme", () =>
    Effect.gen(function* () {
      // Arrange
      const app = yield* OpenTuiTest.mount(Gallery, {}, { width: 72, height: 10 })
      // Act
      const frame = app.setup.captureSpans()
      const lines = frame.lines.map((line) =>
        line.spans.map((span) => ({
          text: span.text,
          fg: hexOf(span.fg),
          bg: Match.value(span.bg.a).pipe(
            Match.when(0, () => background),
            Match.orElse(() => hexOf(span.bg))
          ),
          bold: (span.attributes & 1) === 1,
          dim: (span.attributes & 2) === 2
        }))
      )
      // Assert
      assert.include(app.captureFrame(), "Weft, in a terminal")
      yield* Effect.promise(() =>
        expect(`${JSON.stringify({ cols: frame.cols, background, lines }, null, 2)}\n`).toMatchFileSnapshot(
          "../src/feature/system/engine-target.frame.json"
        )
      )
    }).pipe(Effect.scoped)
  )
})
