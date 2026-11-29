import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  { label: "Email updates", checked: true },
  { label: "Push notifications", checked: false },
  { label: "SMS (unavailable)", checked: false, disabled: true }
]
