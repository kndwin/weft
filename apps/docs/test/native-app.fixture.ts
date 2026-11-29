import { UiSchema } from "@effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { shadcn } from "@weft/theme-shadcn"
import { Schema } from "effect"

const look = { theme: shadcn, mode: "dark" }

const Message = UiSchema.TaggedEnum({ Pressed: {} })

export const App = Native.component({
  name: "App",
  model: Schema.Struct({ count: Schema.Number }),
  message: Message
}).make({
  init: () => ({ count: 0 }),
  update: { Pressed: ($) => $.evolve({ count: $.model.count + 1 }) },
  view: (h, { count }) =>
    h.view
      .style({ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 })
      .children(
        h.text.children(`Pressed ${count} times`),
        ButtonNative(h, look, { tone: "primary", label: "Press me", onPress: Message.Pressed() })
      )
})
