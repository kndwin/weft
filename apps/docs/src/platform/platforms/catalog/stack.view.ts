import { StackNative } from "@weft/components/stack-native"
import { StackTui } from "@weft/components/stack-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "stack",
  layout: "column",
  showcase: [
    { direction: "row", gap: "2", align: "center", items: ["One", "Two", "Three"] },
    { direction: "column", gap: "2", items: ["First", "Second", "Third"] }
  ],
  tui: {
    component: "StackTui",
    module: "stack-tui",
    render: (h, look, props) => StackTui(h, look as never, props as never)
  },
  native: {
    component: "StackNative",
    module: "stack-native",
    render: (h, look, props) => StackNative(h, look as never, props as never)
  }
}
