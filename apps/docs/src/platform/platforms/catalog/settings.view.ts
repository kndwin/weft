import type { PlatformEntry } from "../platforms.schema.ts"
import * as Screen from "../screens/screen.make.ts"
import * as SettingsNative from "../screens/settings-native.component.ts"
import * as SettingsTui from "../screens/settings-tui.component.ts"

export const Platform: PlatformEntry = {
  recipe: "settings",
  layout: "column",
  showcase: [{}],
  tui: { component: "SettingsTui", module: "settings-tui", render: Screen.make(SettingsTui) },
  native: { component: "SettingsNative", module: "settings-native", render: Screen.make(SettingsNative) }
}
