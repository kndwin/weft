import { FileTreeReact } from "@weft/components/file-tree-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const nodes = [
  {
    name: "src",
    children: [
      { name: "button.tsx", tag: "component" },
      { name: "button.component.recipe.ts", tag: "recipe" }
    ]
  },
  { name: "package.json" }
]

export const ProjectFiles = () => {
  const [expanded, setExpanded] = useState<ReadonlyArray<string>>(["src"])
  const [selected, setSelected] = useState("src/button.tsx")
  return (
    <FileTreeReact
      label="Project files"
      nodes={nodes}
      expanded={expanded}
      selected={selected}
      onToggle={(path, open) =>
        setExpanded([
          ...expanded.filter((entry) => entry !== path),
          ...[path].filter(() => open)
        ])
      }
      onSelect={setSelected}
    />
  )
}
