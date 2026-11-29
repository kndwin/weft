import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    before: "Every color comes from the ",
    trigger: "token contract",
    after: ", so themes swap without touching components.",
    title: "Token contract",
    description:
      "Typed CSS variables every theme fills in and every style reads."
  }
]
