import type { PlatformEntry } from "../platforms.schema.ts"
import * as InboxNative from "../screens/inbox-native.component.ts"
import * as InboxTui from "../screens/inbox-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "inbox",
  layout: "column",
  showcase: [{}],
  tui: { component: "InboxTui", module: "inbox-tui", render: Screen.make(InboxTui) },
  native: { component: "InboxNative", module: "inbox-native", render: Screen.make(InboxNative) }
}
