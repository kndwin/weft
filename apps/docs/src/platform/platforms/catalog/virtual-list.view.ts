import { VirtualListNative } from "@weft/components/virtual-list-native"
import { VirtualListTui } from "@weft/components/virtual-list-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "virtual-list",
  layout: "column",
  showcase: [
    { label: "Rows", count: 10000, offset: 0, visible: 5 },
    { label: "Rows", count: 10000, offset: 4980, visible: 5, focused: true }
  ],
  tui: {
    component: "VirtualListTui",
    module: "virtual-list-tui",
    render: (h, look, props) => VirtualListTui(h, look as never, props as never)
  },
  native: {
    component: "VirtualListNative",
    module: "virtual-list-native",
    render: (h, look, props) => VirtualListNative(h, look as never, props as never)
  }
}
