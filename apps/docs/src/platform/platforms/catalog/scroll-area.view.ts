import { ScrollAreaNative } from "@weft/components/scroll-area-native"
import { ScrollAreaTui } from "@weft/components/scroll-area-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "scroll-area",
  layout: "column",
  showcase: [
    {
      label: "Releases",
      rows: ["v0.30.0: new date picker", "v0.29.0: faster builds", "v0.28.0: dark mode fixes", "v0.27.0: toast queue"],
      total: 30
    },
    {
      label: "Releases",
      rows: ["v0.16.0: sortable lists", "v0.15.0: file drop", "v0.14.0: otp field", "v0.13.0: number field"],
      total: 30,
      offset: 14,
      scrolling: true
    }
  ],
  tui: {
    component: "ScrollAreaTui",
    module: "scroll-area-tui",
    render: (h, look, props) => ScrollAreaTui(h, look as never, props as never)
  },
  native: {
    component: "ScrollAreaNative",
    module: "scroll-area-native",
    render: (h, look, props) => ScrollAreaNative(h, look as never, props as never)
  }
}
