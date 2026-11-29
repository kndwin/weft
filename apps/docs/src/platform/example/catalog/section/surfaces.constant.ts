import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = ["base", "card", "muted"].map(
  (surface) => ({
    surface,
    pad: "4",
    gap: "1",
    title: surface,
    description: `surface: "${surface}"`
  })
)
