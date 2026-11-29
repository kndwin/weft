import { ComboboxNative } from "@weft/components/combobox-native"
import { ComboboxTui } from "@weft/components/combobox-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "combobox",
  layout: "column",
  interact: { kind: "list", key: "open", type: "inputValue" },
  showcase: [
    {
      label: "Fruit",
      inputValue: "an",
      value: "banana",
      open: true,
      highlighted: "mango",
      items: [
        { value: "banana", label: "Banana" },
        { value: "mango", label: "Mango" },
        { value: "orange", label: "Orange" }
      ]
    },
    { label: "Country", inputValue: "", placeholder: "Search countries", items: [], disabled: true }
  ],
  tui: {
    component: "ComboboxTui",
    module: "combobox-tui",
    render: (h, look, props) => ComboboxTui(h, look as never, props as never)
  },
  native: {
    component: "ComboboxNative",
    module: "combobox-native",
    render: (h, look, props) => ComboboxNative(h, look as never, props as never)
  }
}
