import { ToolbarNative } from "@weft/components/toolbar-native"
import { ToolbarTui } from "@weft/components/toolbar-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "toolbar",
  layout: "column",
  showcase: [
    {
      label: "Formatting",
      items: [
        { value: "bold", label: "Bold", glyph: "B", pressed: true },
        { value: "italic", label: "Italic", glyph: "I", focused: true },
        { value: "underline", label: "Underline", glyph: "U" },
        "separator",
        { value: "undo", label: "Undo", glyph: "↶" },
        { value: "redo", label: "Redo", glyph: "↷", disabled: true }
      ]
    }
  ],
  tui: {
    component: "ToolbarTui",
    module: "toolbar-tui",
    render: (h, look, props) => ToolbarTui(h, look as never, props as never)
  },
  native: {
    component: "ToolbarNative",
    module: "toolbar-native",
    render: (h, look, props) => ToolbarNative(h, look as never, props as never)
  }
}
