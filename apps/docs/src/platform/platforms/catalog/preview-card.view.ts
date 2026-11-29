import { PreviewCardNative } from "@weft/components/preview-card-native"
import { PreviewCardTui } from "@weft/components/preview-card-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "preview-card",
  layout: "column",
  showcase: [
    {
      before: "Built by ",
      trigger: "@ada",
      after: " last week.",
      title: "Ada Lovelace",
      description: "Writes the engines."
    }
  ],
  tui: {
    component: "PreviewCardTui",
    module: "preview-card-tui",
    render: (h, look, props) => PreviewCardTui(h, look as never, props as never)
  },
  native: {
    component: "PreviewCardNative",
    module: "preview-card-native",
    render: (h, look, props) => PreviewCardNative(h, look as never, props as never)
  }
}
