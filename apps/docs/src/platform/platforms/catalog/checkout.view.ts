import type { PlatformEntry } from "../platforms.schema.ts"
import { CheckoutNative } from "../screens/checkout-native.view.ts"
import { CheckoutTui } from "../screens/checkout-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "checkout",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "CheckoutTui",
    module: "checkout-tui",
    render: (h, look) => CheckoutTui(h, look as never)
  },
  native: {
    component: "CheckoutNative",
    module: "checkout-native",
    render: (h, look) => CheckoutNative(h, look as never)
  }
}
