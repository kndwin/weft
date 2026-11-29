import { TooltipNative } from "@weft/components/tooltip-native"
import { TooltipTui } from "@weft/components/tooltip-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "tooltip",
  layout: "row",
  interact: { kind: "flip", key: "open" },
  showcase: [{ trigger: "Share", content: "Copy a link to this page", open: true }],
  tui: {
    component: "TooltipTui",
    module: "tooltip-tui",
    render: (h, look, props) => TooltipTui(h, look as never, props as never)
  },
  native: {
    component: "TooltipNative",
    module: "tooltip-native",
    render: (h, look, props) => TooltipNative(h, look as never, props as never)
  }
}
