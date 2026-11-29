import { GridNative } from "@weft/components/grid-native"
import { GridTui } from "@weft/components/grid-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "grid",
  layout: "column",
  showcase: [
    { columns: "3", gap: "2", items: [{ label: "Spans two", span: "2" }, "One", "Two", "Three", "Four"] },
    { columns: "2", gap: "2", items: ["Left", "Right", { label: "Full width", span: "full" }] }
  ],
  tui: {
    component: "GridTui",
    module: "grid-tui",
    render: (h, look, props) => GridTui(h, look as never, props as never)
  },
  native: {
    component: "GridNative",
    module: "grid-native",
    render: (h, look, props) => GridNative(h, look as never, props as never)
  }
}
