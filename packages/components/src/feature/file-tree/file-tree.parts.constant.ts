import * as Kit from "@weft/design-system/kit"

const FileTreeDescriptor = Kit.make({
  name: "FileTree",
  parts: {
    root: { states: {} },
    group: { states: {} },
    item: { states: {} },
    row: { states: { selected: "[data-selected]", open: "[data-open]", highlighted: "[data-highlighted]" } },
    chevron: { states: {} },
    name: { states: {} },
    tag: { states: {} }
  },
  vars: {},
  pseudo: ["hover", "focusVisible"]
})

export interface FileTreeParts extends Kit.Type<typeof FileTreeDescriptor> {}
export const FileTreeParts: FileTreeParts = FileTreeDescriptor
