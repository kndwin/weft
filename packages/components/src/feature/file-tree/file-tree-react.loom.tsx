import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FileTreeReact } from "./file-tree-react.component.tsx"

export const FileTreeReactLoom = LoomReact.make({
  title: "File Tree",
  args: {
    label: "Files",
    selected: "src/components/ui/button.tsx",
    expanded: ["src", "src/components", "src/components/ui"] as ReadonlyArray<string>,
    nodes: [
      {
        name: "src",
        children: [
          {
            name: "components",
            children: [
              {
                name: "ui",
                children: [
                  { name: "button.tsx", tag: "component" },
                  { name: "button.component.recipe.ts", tag: "recipe" },
                  { name: "button.component.recipe.web.ts", tag: "web" }
                ]
              }
            ]
          },
          { name: "main.tsx" }
        ]
      },
      { name: "package.json" }
    ]
  },
  render: (args, update) => (
    <FileTreeReact
      label={args.label}
      nodes={args.nodes}
      expanded={args.expanded}
      selected={args.selected}
      onToggle={(path, open) =>
        update({ expanded: [...args.expanded.filter((entry) => entry !== path), ...[path].filter(() => open)] })
      }
      onSelect={(path) => update({ selected: path })}
    />
  ),

  scenarios: {
    "collapses a folder": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /ui/ }))
    ],

    "picks a file": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /main\.tsx/ }))
    ]
  }
})
