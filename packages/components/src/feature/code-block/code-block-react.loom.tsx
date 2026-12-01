import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { CodeBlockReact } from "./code-block-react.component.tsx"

export const CodeBlockReactLoom = LoomReact.make({
  title: "CodeBlock",
  args: {
    title: "select.loom.ts",
    language: "ts" as "ts" | "shell" | "plain",
    code: `export const CodeBlockLoom = Loom.make({
  title: "Select",
  args: { label: "Fruit", value: null, items },
  render: (h, args) => Select(h, { ...args, onPick: ({ value }) => ({ value }) }),
  scenarios: {
    opens: [SelectMessageSchema.RequestedOpen()],
    "picks pear": [SelectMessageSchema.RequestedOpen(), SelectMessageSchema.PickedValue({ value: "pear" })]
  }
})`,
    lineNumbers: true,
    copy: true,
    wrap: false,
    collapsible: false,
    expanded: false,
    lastCopied: ""
  },
  render: (args, update) => (
    <CodeBlockReact
      title={args.title}
      language={args.language}
      code={args.code}
      lineNumbers={args.lineNumbers}
      copy={args.copy}
      wrap={args.wrap}
      collapsible={args.collapsible}
      expanded={args.expanded}
      onExpandedChange={(expanded) => update({ expanded })}
      onCopy={(text) => update({ lastCopied: text })}
    />
  ),

  scenarios: {
    copies: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /copy/i }))],

    "copied, then cleared": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /copy/i }))
    ],

    "copies on click": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /copy/i }))
    ],

    expands: {
      args: {
        collapsible: true,
        title: "tokens.ts",
        code: ["Gray", "Accent", "Danger", "Blue", "Green", "Amber", "Rose", "BlackA", "Spacing", "Size"]
          .flatMap((name, index) => [`export const ${name} = Tokens.${name}`, `// ${index + 1} of 10`, ""])
          .join("\n")
      },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "View code" }))]
    }
  }
})
