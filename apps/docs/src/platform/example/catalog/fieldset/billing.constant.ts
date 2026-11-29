import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    legend: "Billing details",
    fields: [
      { label: "Company", value: "Acme" },
      { label: "Tax ID", value: "" }
    ]
  }
]
