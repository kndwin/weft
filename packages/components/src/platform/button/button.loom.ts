import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Button } from "./button.component.ts"

const press = (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Save" }))

export const ButtonLoom = Loom.make({
  title: "Button",
  args: {
    children: "Save",
    tone: "primary",
    size: "2",
    disabled: false,
    loading: false,
    presses: 0
  },
  render: (h, args) =>
    Button(h, {
      children: args.children,
      tone: args.tone,
      size: args.size,
      disabled: args.disabled,
      loading: args.loading,
      onPress: { presses: args.presses + 1 }
    }),

  scenarios: {
    presses: [press],

    "presses twice": [press, press],

    "press while disabled": { args: { disabled: true }, quiet: true, steps: [press] },

    "press while loading": { args: { loading: true }, quiet: true, steps: [press] }
  }
})
