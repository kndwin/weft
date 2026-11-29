import { PopoverNative } from "@weft/components/popover-native"
import { PopoverTui } from "@weft/components/popover-tui"
import { WithChildren } from "../children.view.ts"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "popover",
  layout: "column",
  showcase: [
    {
      trigger: "Share",
      title: "Share this page",
      description: "Anyone with the link can view.",
      children: [
        { component: "field", props: { label: "Link", value: "weft.dev/p/4f9a2c" } },
        { component: "switch", props: { label: "Allow comments", checked: true } }
      ]
    }
  ],
  tui: {
    component: "PopoverTui",
    module: "popover-tui",
    render: (h, look, props) => PopoverTui(h, look as never, WithChildren(h, look, props, "tui") as never)
  },
  native: {
    component: "PopoverNative",
    module: "popover-native",
    render: (h, look, props) => PopoverNative(h, look as never, WithChildren(h, look, props, "native") as never)
  }
}
