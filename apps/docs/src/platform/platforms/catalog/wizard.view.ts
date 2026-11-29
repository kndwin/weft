import type { PlatformEntry } from "../platforms.schema.ts"
import * as Screen from "../screens/screen.make.ts"
import * as WizardNative from "../screens/wizard-native.component.ts"
import * as WizardTui from "../screens/wizard-tui.component.ts"

export const Platform: PlatformEntry = {
  recipe: "wizard",
  layout: "column",
  showcase: [{}],
  tui: { component: "WizardTui", module: "wizard-tui", render: Screen.make(WizardTui) },
  native: { component: "WizardNative", module: "wizard-native", render: Screen.make(WizardNative) }
}
