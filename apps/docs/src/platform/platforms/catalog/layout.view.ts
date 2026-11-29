import { LayoutNative } from "@weft/components/layout-native"
import { LayoutTui } from "@weft/components/layout-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "layout",
  layout: "column",
  showcase: [{ header: "Header", start: "Start panel", content: "Content", footer: "Footer" }],
  tui: {
    component: "LayoutTui",
    module: "layout-tui",
    render: (h, look, props) => LayoutTui(h, look as never, props as never)
  },
  native: {
    component: "LayoutNative",
    module: "layout-native",
    render: (h, look, props) => LayoutNative(h, look as never, props as never)
  }
}
