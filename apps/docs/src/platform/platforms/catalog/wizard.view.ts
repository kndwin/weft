import type { PlatformEntry } from "../platforms.schema.ts"
import { WizardNative } from "../screens/wizard-native.view.ts"
import { WizardTui } from "../screens/wizard-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "wizard",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "WizardTui",
    module: "wizard-tui",
    render: (h, look) => WizardTui(h, look as never)
  },
  native: {
    component: "WizardNative",
    module: "wizard-native",
    render: (h, look) => WizardNative(h, look as never)
  }
}
