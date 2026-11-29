import { SortableListNative } from "@weft/components/sortable-list-native"
import { SortableListTui } from "@weft/components/sortable-list-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

const todos = [
  { id: "design", label: "Design the token contract" },
  { id: "theme", label: "Write the shadcn theme" },
  { id: "docs", label: "Document every component" },
  { id: "ship", label: "Ship it" }
]

export const Platform: PlatformEntry = {
  recipe: "sortable-list",
  layout: "column",
  showcase: [
    { label: "Tasks", items: todos, moving: "theme" },
    { label: "Tasks", items: todos, focused: "docs", disabled: true }
  ],
  tui: {
    component: "SortableListTui",
    module: "sortable-list-tui",
    render: (h, look, props) => SortableListTui(h, look as never, props as never)
  },
  native: {
    component: "SortableListNative",
    module: "sortable-list-native",
    render: (h, look, props) => SortableListNative(h, look as never, props as never)
  }
}
