import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { HStackNative, VStackNative } from "@weft/components/stack-native"
import { SwitchNative } from "@weft/components/switch-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const toggles = [
  { label: "Email", description: "Replies and mentions, as they happen." },
  { label: "Push", description: "On this device, when the app is closed." },
  { label: "Weekly digest", description: "One summary every Monday." }
]

const defaults = [true, false, true]

const Msg = UiSchema.TaggedEnum({
  Toggled: { index: Schema.Number },
  Saved: {},
  Cancelled: {}
})

const Model = Schema.Struct({
  section: Schema.String,
  toggles: Schema.Array(Schema.Boolean),
  saved: Schema.Boolean
})

const Screen = Native.component({
  name: "SettingsDialogScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  section: "notifications",
  toggles: defaults,
  saved: false
}

const Toggle = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  item: (typeof toggles)[number],
  checked: boolean
) =>
  VStackNative(h, look, {
    gap: "1",
    children: [
      SwitchNative(h, look, { label: item.label, checked }),
      TextNative(h, look, {
        size: "1",
        tone: "muted",
        children: item.description
      })
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return VStackNative(h, look, {
    gap: "4",
    children: [
      HStackNative(h, look, {
        justify: "between",
        children: [
          h.view
            .on("press", () => Msg.Cancelled())
            .children(
              TextNative(h, look, { tone: "accent", children: "Cancel" })
            ),
          TextNative(h, look, { weight: "semibold", children: "Preferences" }),
          h.view
            .on("press", () => Msg.Saved())
            .children(
              TextNative(h, look, {
                tone: "accent",
                weight: "semibold",
                children: "Save"
              })
            )
        ]
      }),
      FieldNative(h, look, { value: "", placeholder: "Search settings" }),
      ToggleGroupNative(h, look, {
        size: "1",
        label: "Preference sections",
        value: [model.section],
        items: [
          { value: "general", label: "General" },
          { value: "notifications", label: "Alerts" },
          { value: "privacy", label: "Privacy" },
          { value: "shortcuts", label: "Keys" }
        ]
      }),
      VStackNative(h, look, {
        gap: "2",
        children: [
          VStackNative(h, look, {
            padX: "1",
            children: [
              TextNative(h, look, {
                size: "1",
                tone: "muted",
                caps: true,
                children: "Notifications"
              })
            ]
          }),
          SectionNative(h, look, {
            surface: "card",
            pad: "4",
            gap: "0",
            children: toggles
              .flatMap((item, index) => [
                SeparatorNative(h, look),
                h.view
                  .on("press", () => Msg.Toggled({ index }))
                  .children(
                    Toggle(h, look, item, model.toggles[index] === true)
                  )
              ])
              .slice(1)
          }),
          VStackNative(h, look, {
            padX: "1",
            children: [
              TextNative(h, look, {
                size: "1",
                tone: "muted",
                children: Match.value(model.saved).pipe(
                  Match.when(true, () => "Changes saved."),
                  Match.orElse(() => "Changes apply when you save.")
                )
              })
            ]
          })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Toggled: ($, { index }) =>
      $.evolve({
        toggles: (values) =>
          values.map((value, at) =>
            Match.value(at === index).pipe(
              Match.when(true, () => !value),
              Match.orElse(() => value)
            )
          ),
        saved: false
      }),
    Saved: ($) => $.evolve({ saved: true }),
    Cancelled: ($) => $.evolve({ toggles: defaults, saved: false })
  },
  view
})
