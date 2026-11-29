import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    trigger: "Actions",
    highlighted: "rename",
    items: [
      { value: "rename", label: "Rename" },
      { value: "duplicate", label: "Duplicate" },
      { value: "archive", label: "Archive", disabled: true },
      "separator",
      { value: "delete", label: "Delete", danger: true }
    ]
  }
]
