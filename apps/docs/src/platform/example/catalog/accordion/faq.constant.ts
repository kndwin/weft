import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    value: ["themes"],
    items: [
      {
        value: "themes",
        title: "Can I write my own theme?",
        content:
          "Yes. A theme fills in every token of the contract; the compiler checks it."
      },
      {
        value: "engine",
        title: "Does it need a runtime stylesheet?",
        content: "No. Styles compile to static CSS at build time."
      },
      {
        value: "kit",
        title: "Which components does it cover?",
        content: "Every @effect/ui-kit component, a batch at a time."
      }
    ]
  }
]
