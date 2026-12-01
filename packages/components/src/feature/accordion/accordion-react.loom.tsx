import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { AccordionReact } from "./accordion-react.component.tsx"

export const AccordionReactLoom = LoomReact.make({
  title: "Accordion",
  args: {
    value: ["themes"] as ReadonlyArray<string>,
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
  render: (args, update) => (
    <AccordionReact
      value={[...args.value]}
      multiple={args.multiple}
      items={args.items.map((entry) => ({ ...entry, content: <p>{entry.content}</p> }))}
      onValueChange={(value) => update({ value })}
    />
  ),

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
