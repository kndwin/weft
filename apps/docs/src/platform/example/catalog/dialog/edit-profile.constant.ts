import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    title: "Edit profile",
    description: "Changes show on your public page.",
    field: { label: "Name", value: "Ada Lovelace" },
    closable: true,
    actions: [{ label: "Save", tone: "primary" }]
  }
]
