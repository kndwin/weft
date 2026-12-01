import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { ToggleGroupReact } from "./toggle-group-react.component.tsx"

export const ToggleGroupReactLoom = LoomReact.make({
  title: "Toggle Group",
  args: {
    label: "Text alignment",
    size: "2" as const,
    multiple: false,
    orientation: "horizontal" as "horizontal" | "vertical",
    disabled: false,
    items: [
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" }
    ],
    value: ["left"],
    focused: false
  },
  render: (args, update) => (
    <ToggleGroupReact
      label={args.label}
      size={args.size}
      multiple={args.multiple}
      orientation={args.orientation}
      disabled={args.disabled}
      items={args.items}
      value={args.value}
      onValueChange={(value) => update({ value })}
      onFocus={() => update({ focused: true })}
      onBlur={() => update({ focused: false })}
    />
  ),

  scenarios: {
    "picks center then right": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Center" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Right" }))
    ],

    "moves with the arrow keys": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Left" }), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "button", { name: "Center" }), "End")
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
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Italic" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Bold" }))
      ]
    }
  }
})
