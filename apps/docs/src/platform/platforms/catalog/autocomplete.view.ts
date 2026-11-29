import { AutocompleteNative } from "@weft/components/autocomplete-native"
import { AutocompleteTui } from "@weft/components/autocomplete-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "combobox",
  layout: "column",
  interact: { kind: "list", key: "open", type: "value" },
  showcase: [
    {
      label: "Tag",
      value: "s",
      open: true,
      highlighted: "stream",
      items: [
        { value: "schema", label: "schema" },
        { value: "stream", label: "stream" },
        { value: "scope", label: "scope" }
      ]
    },
    { label: "Tag", value: "zzz", open: true, items: [] }
  ],
  tui: {
    component: "AutocompleteTui",
    module: "autocomplete-tui",
    render: (h, look, props) => AutocompleteTui(h, look as never, props as never)
  },
  native: {
    component: "AutocompleteNative",
    module: "autocomplete-native",
    render: (h, look, props) => AutocompleteNative(h, look as never, props as never)
  }
}
