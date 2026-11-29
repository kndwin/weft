import { SectionNative } from "@weft/components/section-native"
import { SectionTui } from "@weft/components/section-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "section",
  layout: "row",
  showcase: [
    { surface: "base", pad: "4", gap: "1", title: "base", description: "Page background" },
    { surface: "card", pad: "4", gap: "1", title: "card", description: "Bordered panel" },
    { surface: "muted", pad: "4", gap: "1", title: "muted", description: "Quiet fill" }
  ],
  tui: {
    component: "SectionTui",
    module: "section-tui",
    render: (h, look, props) => SectionTui(h, look as never, props as never)
  },
  native: {
    component: "SectionNative",
    module: "section-native",
    render: (h, look, props) => SectionNative(h, look as never, props as never)
  }
}
