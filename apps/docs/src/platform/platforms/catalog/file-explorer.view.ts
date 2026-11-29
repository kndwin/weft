import type { PlatformEntry } from "../platforms.schema.ts"
import { FileExplorerNative } from "../screens/file-explorer-native.view.ts"
import { FileExplorerTui } from "../screens/file-explorer-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "file-explorer",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "FileExplorerTui",
    module: "file-explorer-tui",
    render: (h, look) => FileExplorerTui(h, look as never)
  },
  native: {
    component: "FileExplorerNative",
    module: "file-explorer-native",
    render: (h, look) => FileExplorerNative(h, look as never)
  }
}
