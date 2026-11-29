import { ToggleNative } from "@weft/components/toggle-native"
import { ToggleTui } from "@weft/components/toggle-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "toggle",
  layout: "row",
  interact: { kind: "flip", key: "pressed" },
  nativeLayout: "row",
  showcase: [
    { label: "Bold", pressed: true },
    { label: "Italic", pressed: false, focused: true },
    { label: "Underline", pressed: false },
    { label: "Strike", pressed: true, disabled: true }
  ],
  tui: {
    component: "ToggleTui",
    module: "toggle-tui",
    render: (h, look, props) => ToggleTui(h, look as never, props as never)
  },
  native: {
    component: "ToggleNative",
    module: "toggle-native",
    render: (h, look, props) => ToggleNative(h, look as never, props as never)
  }
}
