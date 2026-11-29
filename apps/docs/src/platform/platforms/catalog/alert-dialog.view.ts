import { AlertDialogNative } from "@weft/components/alert-dialog-native"
import { AlertDialogTui } from "@weft/components/alert-dialog-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "dialog",
  layout: "column",
  interact: { kind: "dismiss" },
  showcase: [
    { title: "Discard changes?", description: "Your edits since the last save will be lost.", confirm: "Discard" }
  ],
  tui: {
    component: "AlertDialogTui",
    module: "alert-dialog-tui",
    render: (h, look, props) => AlertDialogTui(h, look as never, props as never)
  },
  native: {
    component: "AlertDialogNative",
    module: "alert-dialog-native",
    render: (h, look, props) => AlertDialogNative(h, look as never, props as never)
  }
}
