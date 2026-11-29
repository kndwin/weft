import { RadioGroupNative } from "@weft/components/radio-group-native"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "radio-group",
  layout: "column",
  interact: { kind: "pick", follow: true },
  showcase: [
    {
      label: "Delivery",
      value: "express",
      items: [
        { value: "standard", label: "Standard" },
        { value: "express", label: "Express" },
        { value: "pickup", label: "Pickup (unavailable)", disabled: true }
      ],
      focused: "standard"
    },
    {
      label: "Size",
      orientation: "horizontal",
      value: "M",
      items: [
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "L", label: "L" }
      ]
    }
  ],
  tui: {
    component: "RadioGroupTui",
    module: "radio-group-tui",
    render: (h, look, props) => RadioGroupTui(h, look as never, props as never)
  },
  native: {
    component: "RadioGroupNative",
    module: "radio-group-native",
    render: (h, look, props) => RadioGroupNative(h, look as never, props as never)
  }
}
