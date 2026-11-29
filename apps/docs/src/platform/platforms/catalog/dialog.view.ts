import { DialogNative } from "@weft/components/dialog-native"
import { DialogTui } from "@weft/components/dialog-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "dialog",
  layout: "column",
  interact: { kind: "dismiss" },
  showcase: [
    {
      title: "Invite a teammate",
      description: "We will email them a link to join.",
      field: { label: "Email", value: "grace@example.com" },
      closable: true,
      actions: [{ label: "Cancel" }, { label: "Send invite", tone: "primary" }]
    }
  ],
  tui: {
    component: "DialogTui",
    module: "dialog-tui",
    render: (h, look, props) => DialogTui(h, look as never, props as never)
  },
  native: {
    component: "DialogNative",
    module: "dialog-native",
    render: (h, look, props) => DialogNative(h, look as never, props as never)
  }
}
