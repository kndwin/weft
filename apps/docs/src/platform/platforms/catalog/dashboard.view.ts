import type { PlatformEntry } from "../platforms.schema.ts"
import * as DashboardNative from "../screens/dashboard-native.component.ts"
import * as DashboardTui from "../screens/dashboard-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "dashboard",
  layout: "column",
  showcase: [{}],
  tui: { component: "DashboardTui", module: "dashboard-tui", render: Screen.make(DashboardTui) },
  native: { component: "DashboardNative", module: "dashboard-native", render: Screen.make(DashboardNative) }
}
