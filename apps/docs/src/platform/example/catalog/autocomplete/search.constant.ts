import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Tag",
    placeholder: "Type a tag",
    value: "s",
    open: true,
    highlighted: "schema",
    items: [
      { value: "schema", label: "schema" },
      { value: "stream", label: "stream" },
      { value: "scope", label: "scope" }
    ]
  }
]
