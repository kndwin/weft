import type { PlatformEntry } from "../platforms.schema.ts"
import * as FileExplorerNative from "../screens/file-explorer-native.component.ts"
import * as FileExplorerTui from "../screens/file-explorer-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "file-explorer",
  layout: "column",
  showcase: [{}],
  tui: { component: "FileExplorerTui", module: "file-explorer-tui", render: Screen.make(FileExplorerTui) },
  native: { component: "FileExplorerNative", module: "file-explorer-native", render: Screen.make(FileExplorerNative) }
}
