import { CollapsibleNative } from "@weft/components/collapsible-native"
import { CollapsibleTui } from "@weft/components/collapsible-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "collapsible",
  layout: "column",
  interact: { kind: "flip", key: "open" },
  showcase: [
    { trigger: "Shipping details", open: true, content: "Standard shipping takes 3 to 5 working days." },
    { trigger: "Returns", open: false, focused: true },
    { trigger: "Gift wrapping (unavailable)", open: false, disabled: true }
  ],
  tui: {
    component: "CollapsibleTui",
    module: "collapsible-tui",
    render: (h, look, props) => CollapsibleTui(h, look as never, props as never)
  },
  native: {
    component: "CollapsibleNative",
    module: "collapsible-native",
    render: (h, look, props) => CollapsibleNative(h, look as never, props as never)
  }
}
