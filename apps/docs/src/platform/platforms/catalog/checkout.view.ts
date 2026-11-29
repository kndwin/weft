import type { PlatformEntry } from "../platforms.schema.ts"
import * as CheckoutNative from "../screens/checkout-native.component.ts"
import * as CheckoutTui from "../screens/checkout-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "checkout",
  layout: "column",
  showcase: [{}],
  tui: { component: "CheckoutTui", module: "checkout-tui", render: Screen.make(CheckoutTui) },
  native: { component: "CheckoutNative", module: "checkout-native", render: Screen.make(CheckoutNative) }
}
