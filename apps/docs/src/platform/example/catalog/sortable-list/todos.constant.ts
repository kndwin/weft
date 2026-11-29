import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Tasks",
    items: [
      { id: "design", label: "Design the token contract" },
      { id: "theme", label: "Write the shadcn theme" },
      { id: "docs", label: "Document every component" },
      { id: "ship", label: "Ship it" }
    ]
  }
]
