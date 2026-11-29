import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Fruit",
    placeholder: "Choose a fruit",
    value: "banana",
    open: true,
    highlighted: "cherry",
    items: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
      { value: "cherry", label: "Cherry" },
      { value: "durian", label: "Durian", disabled: true },
      { value: "elderberry", label: "Elderberry" }
    ]
  }
]
