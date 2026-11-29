import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Name",
    value: "Ada Lovelace",
    description: "Shown on your profile."
  },
  {
    label: "Email",
    type: "email",
    value: "ada@",
    invalid: true,
    error: "Enter an email address like ada@example.com"
  }
]
