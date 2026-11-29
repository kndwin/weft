import { TabsNative } from "@weft/components/tabs-native"
import { TabsTui } from "@weft/components/tabs-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "tabs",
  layout: "column",
  interact: { kind: "pick", items: "tabs" },
  showcase: [
    {
      value: "overview",
      focused: "activity",
      tabs: [
        { value: "overview", label: "Overview", content: "Build passed in 42s on main." },
        { value: "activity", label: "Activity", content: "3 deploys today." },
        { value: "settings", label: "Settings", disabled: true }
      ]
    }
  ],
  tui: {
    component: "TabsTui",
    module: "tabs-tui",
    render: (h, look, props) => TabsTui(h, look as never, props as never)
  },
  native: {
    component: "TabsNative",
    module: "tabs-native",
    render: (h, look, props) => TabsNative(h, look as never, props as never)
  }
}
