import type { PlatformEntry } from "../platforms.schema.ts"
import * as Screen from "../screens/screen.make.ts"
import * as SettingsDialogNative from "../screens/settings-dialog-native.component.ts"
import * as SettingsDialogTui from "../screens/settings-dialog-tui.component.ts"

export const Platform: PlatformEntry = {
  recipe: "settings-dialog",
  layout: "column",
  showcase: [{}],
  tui: { component: "SettingsDialogTui", module: "settings-dialog-tui", render: Screen.make(SettingsDialogTui) },
  native: {
    component: "SettingsDialogNative",
    module: "settings-dialog-native",
    render: Screen.make(SettingsDialogNative)
  }
}
