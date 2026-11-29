import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Right-click report.pdf",
    highlighted: "open",
    items: [
      { value: "open", label: "Open" },
      { value: "rename", label: "Rename" },
      "separator",
      { value: "delete", label: "Delete", danger: true }
    ]
  }
]
