import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FileTree } from "./file-tree.component.ts"

export const FileTreeLoom = Loom.make({
  title: "File Tree",
  args: {
    label: "Files",
    selected: "src/components/ui/button.ts",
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
                  { name: "button.ts", tag: "component" },
                  { name: "button.component.recipe.ts", tag: "recipe" },
                  { name: "button.component.recipe.web.ts", tag: "web" }
                ]
              }
            ]
          },
          { name: "main.ts" }
        ]
      },
      { name: "package.json" }
    ]
  },
  render: (h, args) =>
    FileTree(h, {
      ...args,
      onToggle: ({ path, open }) => ({
        expanded: [...args.expanded.filter((entry) => entry !== path), ...[path].filter(() => open)]
      }),
      onSelect: ({ path }) => ({ selected: path })
    }),

  scenarios: {
    "collapses a folder": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /ui/ }))
    ],

    "picks a file": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: /main\.ts/ }))
    ]
  }
})
