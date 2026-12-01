import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ToggleGroup } from "./toggle-group.component.ts"

const item = (root: HTMLElement, name: string) => HtmlLocator.getByRole(root, "button", { name })

const click = (name: string) => (root: HTMLElement) => HtmlLocator.click(item(root, name))

export const ToggleGroupLoom = Loom.make({
  title: "Toggle Group",
  args: {
    label: "Text alignment",
    size: "2",
    multiple: false,
    orientation: "horizontal",
    disabled: false,
    items: [
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" }
    ],
    value: ["left"]
  },
  render: (h, args) => ToggleGroup(h, { ...args, onToggle: ({ value }) => ({ value }) }),

  scenarios: {
    "picks center then right": [click("Center"), click("Right")],

    "moves with the arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(item(root, "Left"), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(item(root, "Center"), "End")
    ],

    "presses several at once": {
      args: {
        label: "Formatting",
        multiple: true,
        items: [
          { value: "bold", label: "Bold" },
          { value: "italic", label: "Italic" },
          { value: "underline", label: "Underline" }
        ],
        value: []
      },
      steps: [click("Bold"), click("Italic"), click("Bold")]
    }
  }
})
