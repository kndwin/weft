import { MenuNative } from "@weft/components/menu-native"
import { MenuTui } from "@weft/components/menu-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "menu",
  layout: "row",
  interact: { kind: "list", focus: "none" },
  showcase: [
    {
      trigger: "File",
      highlighted: "save",
      items: [
        { value: "new", label: "New file", shortcut: "⌘N" },
        { value: "open", label: "Open…", shortcut: "⌘O" },
        { value: "save", label: "Save", shortcut: "⌘S" },
        { value: "export", label: "Export", disabled: true },
        "separator",
        { value: "close", label: "Close window", shortcut: "⌘W", danger: true }
      ]
    }
  ],
  tui: {
    component: "MenuTui",
    module: "menu-tui",
    render: (h, look, props) => MenuTui(h, look as never, props as never)
  },
  native: {
    component: "MenuNative",
    module: "menu-native",
    render: (h, look, props) => MenuNative(h, look as never, props as never)
  }
}
