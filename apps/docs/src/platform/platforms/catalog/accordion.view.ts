import { AccordionNative } from "@weft/components/accordion-native"
import { AccordionTui } from "@weft/components/accordion-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "accordion",
  layout: "column",
  interact: { kind: "multi", label: "title" },
  showcase: [
    {
      value: ["themes"],
      focused: "engine",
      items: [
        {
          value: "themes",
          title: "Can I write my own theme?",
          content: "Yes. A theme fills in every token of the contract."
        },
        { value: "engine", title: "Does it need a runtime stylesheet?", content: "No. Styles compile ahead of time." },
        { value: "legacy", title: "Does it support legacy browsers?", content: "No.", disabled: true }
      ]
    }
  ],
  tui: {
    component: "AccordionTui",
    module: "accordion-tui",
    render: (h, look, props) => AccordionTui(h, look as never, props as never)
  },
  native: {
    component: "AccordionNative",
    module: "accordion-native",
    render: (h, look, props) => AccordionNative(h, look as never, props as never)
  }
}
