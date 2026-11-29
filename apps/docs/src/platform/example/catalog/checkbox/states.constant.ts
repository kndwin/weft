import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  { label: "All toppings", checked: false, indeterminate: true },
  { label: "Cheese", checked: true },
  { label: "Basil", checked: false },
  { label: "Olives", checked: false },
  { label: "Pineapple (sold out)", checked: false, disabled: true }
]
