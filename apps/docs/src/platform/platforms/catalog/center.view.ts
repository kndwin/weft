import { CenterNative } from "@weft/components/center-native"
import { CenterTui } from "@weft/components/center-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "center",
  layout: "column",
  showcase: [{ frame: "muted", items: ["Always in the middle"] }],
  tui: {
    component: "CenterTui",
    module: "center-tui",
    render: (h, look, props) => CenterTui(h, look as never, props as never)
  },
  native: {
    component: "CenterNative",
    module: "center-native",
    render: (h, look, props) => CenterNative(h, look as never, props as never)
  }
}
