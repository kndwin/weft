import { Tokens } from "@weft/components/tokens"
import * as Theme from "@weft/design-system/theme"
import { Layer } from "effect"
import { shadcn } from "./shadcn.theme.ts"

export const shadcnTui = Theme.make(Tokens, {
  name: "shadcn-tui",
  extends: shadcn,
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Spacing, { 1: 0, 2: 1, 3: 1, 4: 2, 6: 2, 8: 3, 12: 4 }),
    Layer.succeed(Tokens.Size, {
      control1: 3,
      control2: 3,
      avatar1: 1,
      avatar2: 2,
      avatar3: 3,
      header: 3,
      sidebar: 24,
      panel: 36,
      content: 80,
      column: 28,
      check: 1,
      switchWidth: 4,
      switchHeight: 1,
      switchThumb: 1,
      sliderTrack: 1,
      sliderThumb: 1,
      field: 32,
      popup: 30,
      dialog: 48,
      drawer: 38,
      tooltip: 24,
      card: 40
    }),
    Layer.succeed(Tokens.Stroke, { border: 1, focus: 1, focusOffset: 0 })
  )
})
