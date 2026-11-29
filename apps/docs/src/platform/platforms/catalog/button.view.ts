import { ButtonNative } from "@weft/components/button-native"
import { ButtonTui } from "@weft/components/button-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "button",
  layout: "row",
  interact: { kind: "press" },
  showcase: [
    { tone: "primary", label: "Save" },
    { tone: "neutral", label: "Cancel", focused: true },
    { tone: "danger", label: "Delete" },
    { tone: "ghost", label: "More" },
    { tone: "neutral", label: "Disabled", disabled: true }
  ],
  tui: {
    component: "ButtonTui",
    module: "button-tui",
    render: (h, look, props) => ButtonTui(h, look as never, props as never)
  },
  native: {
    component: "ButtonNative",
    module: "button-native",
    render: (h, look, props) => ButtonNative(h, look as never, props as never)
  }
}
