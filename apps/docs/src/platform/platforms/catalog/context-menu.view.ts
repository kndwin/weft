import { ContextMenuNative } from "@weft/components/context-menu-native"
import { ContextMenuTui } from "@weft/components/context-menu-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "context-menu",
  layout: "column",
  interact: { kind: "list", focus: "none" },
  showcase: [
    {
      label: "Right-click a file",
      highlighted: "copy",
      items: [
        { value: "open", label: "Open", shortcut: "↵" },
        { value: "copy", label: "Copy", shortcut: "⌘C" },
        { value: "rename", label: "Rename", shortcut: "F2" },
        { value: "share", label: "Share…", disabled: true },
        "separator",
        { value: "delete", label: "Move to trash", shortcut: "⌘⌫", danger: true }
      ]
    }
  ],
  tui: {
    component: "ContextMenuTui",
    module: "context-menu-tui",
    render: (h, look, props) => ContextMenuTui(h, look as never, props as never)
  },
  native: {
    component: "ContextMenuNative",
    module: "context-menu-native",
    render: (h, look, props) => ContextMenuNative(h, look as never, props as never)
  }
}
