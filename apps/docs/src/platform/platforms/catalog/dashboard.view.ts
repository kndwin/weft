import type { PlatformEntry } from "../platforms.schema.ts"
import { DashboardNative } from "../screens/dashboard-native.view.ts"
import { DashboardTui } from "../screens/dashboard-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "dashboard",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "DashboardTui",
    module: "dashboard-tui",
    render: (h, look) => DashboardTui(h, look as never)
  },
  native: {
    component: "DashboardNative",
    module: "dashboard-native",
    render: (h, look) => DashboardNative(h, look as never)
  }
}
