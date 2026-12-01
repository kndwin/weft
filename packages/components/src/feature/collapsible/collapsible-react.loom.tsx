import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CollapsibleReact } from "./collapsible-react.component.tsx"

export const CollapsibleReactLoom = LoomReact.make({
  title: "Collapsible",
  args: {
    trigger: "Shipping details",
    open: false,
    disabled: false,
    text: "Standard shipping takes 3 to 5 working days. Express arrives the next day."
  },
  render: (args, update) => (
    <CollapsibleReact
      trigger={args.trigger}
      open={args.open}
      disabled={args.disabled}
      onOpenChange={(open) => update({ open })}
    >
      <p>{args.text}</p>
    </CollapsibleReact>
  ),

  scenarios: {
    opens: [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Shipping details/ }))
    ],

    "opens then closes": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Shipping details/ })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Shipping details/ }))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /Shipping details/ }))
      ]
    }
  }
})
