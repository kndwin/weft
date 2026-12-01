import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Toolbar } from "./toolbar.component.ts"

const button = (root: HTMLElement, name: string) => HtmlLocator.getByRole(root, "button", { name })

const press = (name: string) => (root: HTMLElement) => {
  const target = button(root, name)
  target.focus()
  HtmlLocator.click(target)
}

export const ToolbarLoom = Loom.make({
  title: "Toolbar",
  args: { label: "Formatting", bold: true, italic: false, underline: false, inserted: "nothing" },
  render: (h, args) =>
    Toolbar(h, {
      label: args.label,
      items: [
        { value: "bold", label: "Bold", glyph: "B", pressed: args.bold, onPress: { bold: !args.bold } },
        { value: "italic", label: "Italic", glyph: "I", pressed: args.italic, onPress: { italic: !args.italic } },
        {
          value: "underline",
          label: "Underline",
          glyph: "U",
          pressed: args.underline,
          onPress: { underline: !args.underline }
        },
        "separator",
        { value: "link", label: "Insert link", onPress: { inserted: "link" } },
        { value: "image", label: "Insert image", disabled: true, onPress: { inserted: "image" } }
      ]
    }),

  scenarios: {
    "presses italic": [press("Italic")],

    "presses bold then underline": [press("Bold"), press("Underline")],

    "moves with arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(button(root, "Bold"), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(button(root, "Italic"), "ArrowRight")
    ],

    "jumps to the ends": [
      (root: HTMLElement) => HtmlLocator.keydown(button(root, "Bold"), "End"),
      (root: HTMLElement) => HtmlLocator.keydown(button(root, "Insert link"), "Home")
    ]
  }
})
