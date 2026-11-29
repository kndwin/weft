import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Plan",
    value: "pro",
    items: [
      { value: "hobby", label: "Hobby" },
      { value: "pro", label: "Pro" },
      { value: "team", label: "Team" },
      { value: "enterprise", label: "Enterprise (contact us)", disabled: true }
    ]
  }
]
