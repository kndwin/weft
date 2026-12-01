import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Slider } from "./slider.component.ts"

const press = (key: string, modifiers?: { readonly shift?: boolean }) => (root: HTMLElement) =>
  HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), key, modifiers)

export const SliderLoom = Loom.make({
  title: "Slider",
  args: {
    label: "Volume",
    value: 40,
    min: 0,
    max: 100,
    step: 1,
    disabled: false
  },
  render: (h, args) => Slider(h, { ...args, onMove: ({ value }) => ({ value }), onCommit: ({ value }) => ({ value }) }),

  scenarios: {
    "steps up with the arrow keys": [press("ArrowRight"), press("ArrowRight"), press("ArrowUp")],

    "jumps with shift": [press("ArrowRight", { shift: true }), press("ArrowLeft", { shift: true })],

    "goes to the ends": [press("End"), press("Home")],

    "steps by ten": {
      args: { step: 10, value: 50 },
      steps: [press("ArrowRight"), press("ArrowLeft"), press("ArrowLeft")]
    }
  }
})
