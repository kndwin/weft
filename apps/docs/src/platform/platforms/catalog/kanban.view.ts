import type { PlatformEntry } from "../platforms.schema.ts"
import { KanbanNative } from "../screens/kanban-native.view.ts"
import { KanbanTui } from "../screens/kanban-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "kanban",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "KanbanTui",
    module: "kanban-tui",
    render: (h, look) => KanbanTui(h, look as never)
  },
  native: {
    component: "KanbanNative",
    module: "kanban-native",
    render: (h, look) => KanbanNative(h, look as never)
  }
}
