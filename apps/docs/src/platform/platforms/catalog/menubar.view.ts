import { MenubarNative } from "@weft/components/menubar-native"
import { MenubarTui } from "@weft/components/menubar-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "menubar",
  layout: "column",
  showcase: [
    {
      label: "Editor",
      open: "Edit",
      highlighted: "redo",
      focused: "Edit",
      menus: [
        { name: "File", items: [] },
        {
          name: "Edit",
          items: [
            { value: "undo", label: "Undo", shortcut: "⌘Z" },
            { value: "redo", label: "Redo", shortcut: "⇧⌘Z" },
            "separator",
            { value: "cut", label: "Cut", shortcut: "⌘X" },
            { value: "copy", label: "Copy", shortcut: "⌘C" },
            { value: "paste", label: "Paste", shortcut: "⌘V", disabled: true }
          ]
        },
        { name: "View", items: [] }
      ]
    }
  ],
  tui: {
    component: "MenubarTui",
    module: "menubar-tui",
    render: (h, look, props) => MenubarTui(h, look as never, props as never)
  },
  native: {
    component: "MenubarNative",
    module: "menubar-native",
    render: (h, look, props) => MenubarNative(h, look as never, props as never)
  }
}
