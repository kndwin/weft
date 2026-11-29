import { SelectNative } from "@weft/components/select-native"
import { SelectTui } from "@weft/components/select-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

const fruit = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "durian", label: "Durian", disabled: true }
]

export const Platform: PlatformEntry = {
  recipe: "select",
  layout: "column",
  interact: { kind: "list", key: "open" },
  showcase: [
    { label: "Fruit", value: null, placeholder: "Choose a fruit", items: fruit, focused: true },
    { label: "Fruit", value: "banana", items: fruit, open: true, highlighted: "cherry" },
    { label: "Fruit", value: "apple", items: fruit, disabled: true }
  ],
  tui: {
    component: "SelectTui",
    module: "select-tui",
    render: (h, look, props) => SelectTui(h, look as never, props as never)
  },
  native: {
    component: "SelectNative",
    module: "select-native",
    render: (h, look, props) => SelectNative(h, look as never, props as never)
  }
}
