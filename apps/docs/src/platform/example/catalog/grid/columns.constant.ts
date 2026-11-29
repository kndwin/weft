import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    columns: "3",
    gap: "2",
    stack: true,
    items: [
      { label: "Spans two columns", span: "2" },
      "One",
      "Two",
      "Three",
      "Four"
    ]
  }
]
