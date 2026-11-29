import { SeparatorNative } from "@weft/components/separator-native"
import { SeparatorTui } from "@weft/components/separator-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "separator",
  layout: "column",
  showcase: [
    { items: ["weft", "Typed styles for @effect/ui-kit."] },
    { orientation: "vertical", items: ["Docs", "Themes", "GitHub"] }
  ],
  tui: {
    component: "SeparatorTui",
    module: "separator-tui",
    render: (h, look, props) => SeparatorTui(h, look as never, props as never)
  },
  native: {
    component: "SeparatorNative",
    module: "separator-native",
    render: (h, look, props) => SeparatorNative(h, look as never, props as never)
  }
}
