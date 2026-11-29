import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Formatting",
    items: [
      { value: "bold", label: "Bold", glyph: "B", pressed: true },
      { value: "italic", label: "Italic", glyph: "I", pressed: false },
      { value: "underline", label: "Underline", glyph: "U", pressed: false },
      "separator",
      { value: "link", label: "Insert link", glyph: "↗" },
      { value: "image", label: "Insert image", glyph: "▣", disabled: true }
    ]
  }
]
