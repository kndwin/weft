import { ToastNative } from "@weft/components/toast-native"
import { ToastTui } from "@weft/components/toast-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "toast",
  layout: "column",
  showcase: [
    {
      toasts: [
        { title: "Saved", description: "Your changes are live.", type: "success" },
        { title: "Couldn't save", description: "Check your connection.", type: "error" },
        { title: "Update available", description: "Restart to install v2.4." }
      ]
    }
  ],
  tui: {
    component: "ToastTui",
    module: "toast-tui",
    render: (h, look, props) => ToastTui(h, look as never, props as never)
  },
  native: {
    component: "ToastNative",
    module: "toast-native",
    render: (h, look, props) => ToastNative(h, look as never, props as never)
  }
}
