import * as Loom from "@weft/loom/Loom"
import { Text } from "./text.component.ts"

export const TextLoom = Loom.make({
  title: "Text",
  args: {
    children: "The quick brown fox jumps over the lazy dog.",
    size: "3",
    tone: "default",
    weight: "regular",
    mono: false,
    truncate: false,
    caps: false
  },
  render: (h, args) =>
    h.div.children(
      Text(h.p, {
        size: args.size,
        tone: args.tone,
        weight: args.weight,
        mono: args.mono,
        truncate: args.truncate,
        caps: args.caps
      }).children(args.children)
    ),

  scenarios: {
    "muted caption": {
      args: { children: "Updated 2 minutes ago", size: "1", tone: "muted", caps: true },
      steps: []
    },

    "semibold heading": { args: { children: "Billing details", size: "5", weight: "semibold" }, steps: [] },

    "truncated mono": {
      args: {
        children: "packages/components/src/feature/number-field/number-field.component.recipe.web.ts",
        mono: true,
        truncate: true
      },
      steps: []
    }
  }
})
