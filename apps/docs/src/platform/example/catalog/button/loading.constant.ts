import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  { tone: "primary", label: "Save" },
  { label: "Reset" },
  { label: "Disabled", disabled: true }
]
