import { AvatarNative } from "@weft/components/avatar-native"
import { AvatarTui } from "@weft/components/avatar-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "avatar",
  layout: "row",
  nativeLayout: "row",
  showcase: [
    { name: "Ada Lovelace", size: "1" },
    { name: "Grace Hopper", size: "2" },
    { name: "Alan Turing", size: "3" },
    { name: "Katherine Johnson", size: "3", shape: "square" }
  ],
  tui: {
    component: "AvatarTui",
    module: "avatar-tui",
    render: (h, look, props) => AvatarTui(h, look as never, props as never)
  },
  native: {
    component: "AvatarNative",
    module: "avatar-native",
    render: (h, look, props) => AvatarNative(h, look as never, props as never)
  }
}
