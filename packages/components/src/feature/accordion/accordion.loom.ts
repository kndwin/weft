import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Accordion } from "./accordion.component.ts"

export const AccordionLoom = Loom.make({
  title: "Accordion",
  args: {
    value: ["themes"],
    multiple: false,
    items: [
      {
        value: "themes",
        title: "Can I write my own theme?",
        content: "Yes. A theme fills in every token of the contract; the compiler checks it."
      },
      {
        value: "engine",
        title: "Does it need a runtime stylesheet?",
        content: "No. Styles compile to static CSS at build time."
      },
      {
        value: "kit",
        title: "Which components does it cover?",
        content: "Every @effect/ui-kit component, a batch at a time."
      }
    ]
  },
  render: (h, args) =>
    Accordion(h, {
      ...args,
      items: args.items.map((entry) => ({ ...entry, content: [h.p.children(entry.content)] })),
      onValueChange: ({ value }) => ({ value })
    }),

  scenarios: {
    "opens the second question": [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Does it need a runtime stylesheet?" }))
    ],

    "closes the open question": [
      (root: HTMLElement) =>
        HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Can I write my own theme?" }))
    ],

    "opens two at once": {
      args: { multiple: true },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Does it need a runtime stylesheet?" })),
        (root: HTMLElement) =>
          HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Which components does it cover?" }))
      ]
    }
  }
})
