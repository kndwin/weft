import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Fruit",
    placeholder: "Search fruit",
    inputValue: "Ap",
    value: "apple",
    open: true,
    highlighted: "grape",
    items: [
      { value: "apple", label: "Apple" },
      { value: "grape", label: "Grape" }
    ]
  }
]
