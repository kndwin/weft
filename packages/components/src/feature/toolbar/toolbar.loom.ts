import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Toolbar } from "./toolbar.component.ts"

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
    "presses italic": [
      (root: HTMLElement) => {
        const target = HtmlLocator.getByRole(root, "button", { name: "Italic" })
        target.focus()
        HtmlLocator.click(target)
      }
    ],

    "presses bold then underline": [
      (root: HTMLElement) => {
        const target = HtmlLocator.getByRole(root, "button", { name: "Bold" })
        target.focus()
        HtmlLocator.click(target)
      },
      (root: HTMLElement) => {
        const target = HtmlLocator.getByRole(root, "button", { name: "Underline" })
        target.focus()
        HtmlLocator.click(target)
      }
    ],

    "moves with arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Bold" }), "ArrowRight"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Italic" }), "ArrowRight")
    ],

    "jumps to the ends": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Bold" }), "End"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Insert link" }), "Home")
    ]
  }
})
