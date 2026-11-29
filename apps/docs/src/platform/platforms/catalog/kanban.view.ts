import type { PlatformEntry } from "../platforms.schema.ts"
import * as KanbanNative from "../screens/kanban-native.component.ts"
import * as KanbanTui from "../screens/kanban-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "kanban",
  layout: "column",
  showcase: [{}],
  tui: { component: "KanbanTui", module: "kanban-tui", render: Screen.make(KanbanTui) },
  native: { component: "KanbanNative", module: "kanban-native", render: Screen.make(KanbanNative) }
}
