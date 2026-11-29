import { ProgressNative } from "@weft/components/progress-native"
import { ProgressTui } from "@weft/components/progress-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "progress",
  layout: "column",
  showcase: [
    { label: "Uploading", value: 40 },
    { label: "Installed", value: 100 },
    { label: "Syncing", value: null }
  ],
  tui: {
    component: "ProgressTui",
    module: "progress-tui",
    render: (h, look, props) => ProgressTui(h, look as never, props as never)
  },
  native: {
    component: "ProgressNative",
    module: "progress-native",
    render: (h, look, props) => ProgressNative(h, look as never, props as never)
  }
}
