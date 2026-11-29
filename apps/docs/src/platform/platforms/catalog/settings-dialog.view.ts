import type { PlatformEntry } from "../platforms.schema.ts"
import { SettingsDialogNative } from "../screens/settings-dialog-native.view.ts"
import { SettingsDialogTui } from "../screens/settings-dialog-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "settings-dialog",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "SettingsDialogTui",
    module: "settings-dialog-tui",
    render: (h, look) => SettingsDialogTui(h, look as never)
  },
  native: {
    component: "SettingsDialogNative",
    module: "settings-dialog-native",
    render: (h, look) => SettingsDialogNative(h, look as never)
  }
}
