import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Collapsible } from "./collapsible.component.ts"

const trigger = (root: HTMLElement) => HtmlLocator.getByRole(root, "button", { name: /Shipping details/ })

export const CollapsibleLoom = Loom.make({
  title: "Collapsible",
  args: {
    trigger: "Shipping details",
    open: false,
    disabled: false,
    text: "Standard shipping takes 3 to 5 working days. Express arrives the next day."
  },
  render: (h, args) =>
    Collapsible(h, {
      ...args,
      children: [h.p.children(args.text)],
      onOpenChange: ({ open }) => ({ open })
    }),

  scenarios: {
    opens: [(root: HTMLElement) => HtmlLocator.click(trigger(root))],

    "opens then closes": [
      (root: HTMLElement) => HtmlLocator.click(trigger(root)),
      (root: HTMLElement) => HtmlLocator.click(trigger(root))
    ],

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.click(trigger(root))]
    }
  }
})
