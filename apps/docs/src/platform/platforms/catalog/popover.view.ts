import { PopoverNative } from "@weft/components/popover-native"
import { PopoverTui } from "@weft/components/popover-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "popover",
  layout: "column",
  showcase: [
    {
      trigger: "Share",
      title: "Share this page",
      description: "Anyone with the link can view.",
      body: "weft.dev/p/4f9a2c"
    }
  ],
  tui: {
    component: "PopoverTui",
    module: "popover-tui",
    render: (h, look, props) => PopoverTui(h, look as never, props as never)
  },
  native: {
    component: "PopoverNative",
    module: "popover-native",
    render: (h, look, props) => PopoverNative(h, look as never, props as never)
  }
}
