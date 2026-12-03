import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { HStackNative, VStackNative } from "@weft/components/stack-native"
import { SwitchNative } from "@weft/components/switch-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const notifications = [
  {
    label: "Mentions",
    description: "When someone @mentions you or replies to your thread."
  },
  {
    label: "Weekly digest",
    description: "A Monday summary of what changed in your projects."
  },
  {
    label: "Product updates",
    description: "New features and the occasional survey."
  }
]

const Msg = UiSchema.TaggedEnum({
  Toggled: { index: Schema.Number },
  ToggledDensity: {},
  Saved: {}
})

const Model = Schema.Struct({
  displayName: Schema.String,
  bio: Schema.String,
  language: Schema.String,
  notifications: Schema.Array(Schema.Boolean),
  density: Schema.String,
  dirty: Schema.Boolean
})

const Screen = Native.component({
  name: "SettingsScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  displayName: "Ada Lovelace",
  bio: "Writes the first programs.",
  language: "en",
  notifications: [true, true, false],
  density: "comfortable",
  dirty: true
}

const Group = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  title: string,
  children: ReadonlyArray<Native.NoTextInput<Msg, unknown>>
) =>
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
            children: title
          })
        ]
      }),
      SectionNative(h, look, { surface: "card", pad: "4", gap: "4", children })
    ]
  })

const Toggle = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  item: (typeof notifications)[number],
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
    gap: "6",
    children: [
      HStackNative(h, look, {
        justify: "between",
        children: [
          VStackNative(h, look, {
            children: [
              TextNative(h, look, {
                size: "6",
                weight: "semibold",
                children: "Settings"
              }),
              TextNative(h, look, {
                size: "1",
                tone: "muted",
                children: Match.value(model.dirty).pipe(
                  Match.when(true, () => "Unsaved changes"),
                  Match.orElse(() => "All changes saved")
                )
              })
            ]
          }),
          h.view
            .on("press", () => Msg.Saved())
            .children(
              ButtonNative(h, look, {
                tone: "primary",
                size: "1",
                label: "Save"
              })
            )
        ]
      }),
      SectionNative(h, look, {
        surface: "card",
        pad: "4",
        children: [
          HStackNative(h, look, {
            gap: "3",
            children: [
              AvatarNative(h, look, { name: model.displayName, size: "3" }),
              VStackNative(h, look, {
                gap: "1",
                children: [
                  TextNative(h, look, {
                    weight: "semibold",
                    children: model.displayName
                  }),
                  TextNative(h, look, {
                    size: "2",
                    tone: "muted",
                    children: "ada@example.com"
                  })
                ]
              })
            ]
          })
        ]
      }),
      Group(h, look, "Profile", [
        FieldNative(h, look, {
          label: "Display name",
          value: model.displayName,
          focused: true
        }),
        FieldNative(h, look, {
          label: "Bio",
          value: model.bio,
          description: "Shown on your profile and next to your comments."
        }),
        SelectNative(h, look, {
          label: "Language",
          value: model.language,
          items: [
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" }
          ]
        })
      ]),
      Group(
        h,
        look,
        "Notifications",
        notifications.map((item, index) =>
          h.view
            .on("press", () => Msg.Toggled({ index }))
            .children(
              Toggle(h, look, item, model.notifications[index] === true)
            )
        )
      ),
      Group(h, look, "Appearance", [
        h.view
          .on("press", () => Msg.ToggledDensity())
          .children(
            RadioGroupNative(h, look, {
              label: "Density",
              value: model.density,
              items: [
                { value: "comfortable", label: "Comfortable" },
                { value: "compact", label: "Compact" }
              ]
            })
          )
      ])
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Toggled: ($, { index }) =>
      $.evolve({
        notifications: (values) =>
          values.map((value, at) =>
            Match.value(at === index).pipe(
              Match.when(true, () => !value),
              Match.orElse(() => value)
            )
          ),
        dirty: true
      }),
    ToggledDensity: ($) =>
      $.evolve({
        density: (density) =>
          Match.value(density).pipe(
            Match.when("comfortable", () => "compact"),
            Match.orElse(() => "comfortable")
          ),
        dirty: true
      }),
    Saved: ($) => $.evolve({ dirty: false })
  },
  view
})
