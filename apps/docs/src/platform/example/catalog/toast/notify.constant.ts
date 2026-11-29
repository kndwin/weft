import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    toasts: [
      {
        title: "Saved",
        description: "Your changes are live.",
        type: "success"
      },
      {
        title: "Couldn't save",
        description: "Check your connection.",
        type: "error"
      }
    ]
  }
]
