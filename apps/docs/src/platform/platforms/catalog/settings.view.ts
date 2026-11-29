import type { PlatformEntry } from "../platforms.schema.ts"
import { SettingsNative } from "../screens/settings-native.view.ts"
import { SettingsTui } from "../screens/settings-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "settings",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "SettingsTui",
    module: "settings-tui",
    render: (h, look) => SettingsTui(h, look as never)
  },
  native: {
    component: "SettingsNative",
    module: "settings-native",
    render: (h, look) => SettingsNative(h, look as never)
  }
}
