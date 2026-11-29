import { CheckboxNative } from "@weft/components/checkbox-native"
import { CheckboxTui } from "@weft/components/checkbox-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "checkbox",
  layout: "column",
  interact: { kind: "flip", key: "checked" },
  showcase: [
    { label: "Remember me", checked: true },
    { label: "Some selected", checked: false, indeterminate: true },
    { label: "Subscribe", checked: false, focused: true },
    { label: "Locked", checked: true, disabled: true }
  ],
  tui: {
    component: "CheckboxTui",
    module: "checkbox-tui",
    render: (h, look, props) => CheckboxTui(h, look as never, props as never)
  },
  native: {
    component: "CheckboxNative",
    module: "checkbox-native",
    render: (h, look, props) => CheckboxNative(h, look as never, props as never)
  }
}
