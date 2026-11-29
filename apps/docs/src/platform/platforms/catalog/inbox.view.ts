import type { PlatformEntry } from "../platforms.schema.ts"
import { InboxNative } from "../screens/inbox-native.view.ts"
import { InboxTui } from "../screens/inbox-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "inbox",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "InboxTui",
    module: "inbox-tui",
    render: (h, look) => InboxTui(h, look as never)
  },
  native: {
    component: "InboxNative",
    module: "inbox-native",
    render: (h, look) => InboxNative(h, look as never)
  }
}
