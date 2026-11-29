import { FileDropNative } from "@weft/components/file-drop-native"
import { FileDropTui } from "@weft/components/file-drop-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "file-drop",
  layout: "column",
  showcase: [
    {
      label: "Upload photos",
      trigger: "Choose photos",
      hint: "PNG or JPEG, or drop them here",
      files: [
        { name: "beach.png", size: "1.2 MB" },
        { name: "sunset.jpg", size: "860 KB" }
      ]
    },
    { label: "Drop to upload", trigger: "Choose files", hint: "Release to add 3 files", over: true }
  ],
  tui: {
    component: "FileDropTui",
    module: "file-drop-tui",
    render: (h, look, props) => FileDropTui(h, look as never, props as never)
  },
  native: {
    component: "FileDropNative",
    module: "file-drop-native",
    render: (h, look, props) => FileDropNative(h, look as never, props as never)
  }
}
