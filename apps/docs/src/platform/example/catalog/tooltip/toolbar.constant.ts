import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  { trigger: "↶", content: "Undo", open: true },
  { trigger: "↷", content: "Redo", open: false },
  { trigger: "⎙", content: "Print", open: false }
]
