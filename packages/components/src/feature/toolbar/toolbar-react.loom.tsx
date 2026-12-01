import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ToolbarReact } from "./toolbar-react.component.tsx"

export const ToolbarReactLoom = LoomReact.make({
  title: "Toolbar",
  args: { label: "Formatting", bold: true, italic: false, underline: false, inserted: "nothing" },
  render: (args, update) => (
    <ToolbarReact
      label={args.label}
      items={[
        { value: "bold", label: "Bold", glyph: "B", pressed: args.bold, onClick: () => update({ bold: !args.bold }) },
        {
          value: "italic",
          label: "Italic",
          glyph: "I",
          pressed: args.italic,
          onClick: () => update({ italic: !args.italic })
        },
        {
          value: "underline",
          label: "Underline",
          glyph: "U",
          pressed: args.underline,
          onClick: () => update({ underline: !args.underline })
        },
        "separator",
        { value: "link", label: "Insert link", onClick: () => update({ inserted: "link" }) },
        { value: "image", label: "Insert image", disabled: true, onClick: () => update({ inserted: "image" }) }
      ]}
    />
  ),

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

    "moves with arrow keys": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Bold" }), "ArrowRight"),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Italic" }), "ArrowRight")
      ]
    },

    "jumps to the ends": {
      args: {},
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Bold" }), "End"),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Insert link" }), "Home")
      ]
    }
  }
})
