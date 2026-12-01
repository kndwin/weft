import * as LoomReact from "@weft/loom/loom-react"
import type { ComponentProps } from "react"
import { TextReact } from "./text-react.component.tsx"

type TextProps = ComponentProps<typeof TextReact>

export const TextReactLoom = LoomReact.make({
  title: "Text",
  args: {
    children: "The quick brown fox jumps over the lazy dog.",
    size: "3" as TextProps["size"],
    tone: "default" as TextProps["tone"],
    weight: "regular" as TextProps["weight"],
    mono: false,
    truncate: false,
    caps: false
  },
  render: (args) => (
    <div>
      <TextReact
        as="p"
        size={args.size}
        tone={args.tone}
        weight={args.weight}
        mono={args.mono}
        truncate={args.truncate}
        caps={args.caps}
      >
        {args.children}
      </TextReact>
    </div>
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
