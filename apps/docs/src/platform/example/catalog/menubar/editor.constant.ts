import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Editor",
    open: "File",
    highlighted: "open",
    menus: [
      {
        name: "File",
        items: [
          { value: "new", label: "New" },
          { value: "open", label: "Open…" },
          "separator",
          { value: "save", label: "Save" }
        ]
      },
      {
        name: "Edit",
        items: [
          { value: "undo", label: "Undo" },
          { value: "redo", label: "Redo" }
        ]
      },
      {
        name: "View",
        items: [
          { value: "zoom-in", label: "Zoom in" },
          { value: "zoom-out", label: "Zoom out" }
        ]
      }
    ]
  }
]
