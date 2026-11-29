import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    trigger: "View options",
    title: "View",
    description: "Choose how dense the list is.",
    children: [
      { component: "switch", props: { label: "Compact rows", checked: false } }
    ]
  }
]
