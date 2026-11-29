import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    direction: "row",
    gap: "2",
    align: "center",
    items: ["HStack", "Cancel", "Save"]
  },
  {
    direction: "column",
    gap: "2",
    items: ["VStack · One", "VStack · Two", "VStack · Three"]
  }
]
