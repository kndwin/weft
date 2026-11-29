import { DrawerNative } from "@weft/components/drawer-native"
import { DrawerTui } from "@weft/components/drawer-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "drawer",
  layout: "column",
  interact: { kind: "dismiss" },
  showcase: [
    {
      side: "bottom",
      title: "Share link",
      description: "Anyone with the link can view.",
      body: "weft.dev/s/4f9a2c",
      actions: [{ label: "Copy", tone: "primary" }]
    }
  ],
  tui: {
    component: "DrawerTui",
    module: "drawer-tui",
    render: (h, look, props) => DrawerTui(h, look as never, props as never)
  },
  native: {
    component: "DrawerNative",
    module: "drawer-native",
    render: (h, look, props) => DrawerNative(h, look as never, props as never)
  }
}
