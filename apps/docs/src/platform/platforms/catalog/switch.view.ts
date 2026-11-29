import { SwitchNative } from "@weft/components/switch-native"
import { SwitchTui } from "@weft/components/switch-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "switch",
  layout: "column",
  interact: { kind: "flip", key: "checked" },
  showcase: [
    { label: "Wi-Fi", checked: true },
    { label: "Bluetooth", checked: false, focused: true },
    { label: "Airplane mode", checked: false, disabled: true }
  ],
  tui: {
    component: "SwitchTui",
    module: "switch-tui",
    render: (h, look, props) => SwitchTui(h, look as never, props as never)
  },
  native: {
    component: "SwitchNative",
    module: "switch-native",
    render: (h, look, props) => SwitchNative(h, look as never, props as never)
  }
}
