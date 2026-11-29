import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    legend: "Billing details",
    children: [
      { component: "field", props: { label: "Company", value: "Acme" } },
      { component: "field", props: { label: "Tax ID", value: "" } }
    ]
  }
]
