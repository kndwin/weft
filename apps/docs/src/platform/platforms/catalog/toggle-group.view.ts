import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import { ToggleGroupTui } from "@weft/components/toggle-group-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "toggle-group",
  layout: "column",
  interact: { kind: "multi" },
  showcase: [
    {
      label: "View",
      items: [
        { value: "list", label: "List" },
        { value: "grid", label: "Grid" },
        { value: "board", label: "Board" }
      ],
      value: ["grid"],
      focused: "board"
    },
    {
      size: "1",
      label: "Style",
      items: [
        { value: "b", label: "B" },
        { value: "i", label: "I" },
        { value: "u", label: "U" }
      ],
      value: ["b", "u"]
    }
  ],
  tui: {
    component: "ToggleGroupTui",
    module: "toggle-group-tui",
    render: (h, look, props) => ToggleGroupTui(h, look as never, props as never)
  },
  native: {
    component: "ToggleGroupNative",
    module: "toggle-group-native",
    render: (h, look, props) => ToggleGroupNative(h, look as never, props as never)
  }
}
