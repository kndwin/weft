import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { SwitchTui } from "@weft/components/switch-tui"
import { TabsTui } from "@weft/components/tabs-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const tabs = ["profile", "notifications", "appearance"] as const

const fieldCounts = { profile: 3, notifications: 3, appearance: 1 }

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

const densities = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" }
]

const Msg = UiSchema.TaggedEnum({
  MovedTab: { delta: Schema.Number },
  FocusedNext: {},
  Toggled: {},
  Saved: {}
})

const Model = Schema.Struct({
  tab: Schema.Literals(tabs),
  focus: Schema.Number,
  displayName: Schema.String,
  bio: Schema.String,
  language: Schema.String,
  notifications: Schema.Array(Schema.Boolean),
  density: Schema.String,
  dirty: Schema.Boolean
})

const Screen = OpenTui.component({
  name: "SettingsScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  tab: "profile",
  focus: 0,
  displayName: "Ada Lovelace",
  bio: "Writes the first programs.",
  language: "en",
  notifications: [true, true, false],
  density: "comfortable",
  dirty: true
}

const Profile = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) => [
  HStackTui(h, look, {
    gap: "4",
    children: [
      AvatarTui(h, look, { name: model.displayName }),
      VStackTui(h, look, {
        children: [
          TextTui(h, look, { weight: "semibold", children: model.displayName }),
          TextTui(h, look, { tone: "muted", children: "ada@example.com" })
        ]
      })
    ]
  }),
  HStackTui(h, look, {
    align: "stretch",
    gap: "12",
    children: [
      StackItemTui(h, look, {
        even: true,
        children: [
          VStackTui(h, look, {
            gap: "2",
            children: [
              FieldTui(h, look, {
                label: "Display name",
                value: model.displayName,
                focused: model.focus === 0
              }),
              SelectTui(h, look, {
                label: "Language",
                value: model.language,
                items: [
                  { value: "en", label: "English" },
                  { value: "fr", label: "Français" },
                  { value: "ja", label: "日本語" }
                ],
                focused: model.focus === 1
              })
            ]
          })
        ]
      }),
      StackItemTui(h, look, {
        even: true,
        children: [
          FieldTui(h, look, {
            label: "Bio",
            value: model.bio,
            description: "Shown on your profile and next to your comments.",
            focused: model.focus === 2
          })
        ]
      })
    ]
  })
]

const Notifications = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) =>
  notifications.map((item, index) =>
    VStackTui(h, look, {
      children: [
        SwitchTui(h, look, {
          label: item.label,
          checked: model.notifications[index] === true,
          focused: model.focus === index
        }),
        VStackTui(h, look, {
          padX: "12",
          children: [
            VStackTui(h, look, {
              padX: "2",
              children: [
                TextTui(h, look, { tone: "muted", children: item.description })
              ]
            })
          ]
        })
      ]
    })
  )

const Appearance = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) => [
  RadioGroupTui(h, look, {
    label: "Density",
    value: model.density,
    items: densities,
    focused: model.density
  })
]

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          SectionTui(h, look, {
            surface: "muted",
            children: [
              HStackTui(h, look, {
                align: "stretch",
                justify: "between",
                padX: "2",
                children: [
                  TextTui(h, look, {
                    weight: "semibold",
                    children: "◆ weft  Settings"
                  }),
                  Match.value(model.dirty).pipe(
                    Match.when(true, () =>
                      TextTui(h, look, {
                        tone: "accent",
                        children: "● Unsaved changes"
                      })
                    ),
                    Match.orElse(() =>
                      TextTui(h, look, {
                        tone: "muted",
                        children: "✓ All changes saved"
                      })
                    )
                  )
                ]
              })
            ]
          }),
          TabsTui(h, look, {
            value: model.tab,
            tabs: [
              {
                value: "profile",
                label: "Profile",
                content: "Your name, bio and language, as teammates see them."
              },
              {
                value: "notifications",
                label: "Notifications",
                content: "What reaches you, and how often."
              },
              {
                value: "appearance",
                label: "Appearance",
                content: "How Weft looks on this device."
              }
            ]
          }),
          SectionTui(h, look, {
            surface: "card",
            pad: "2",
            gap: "2",
            children: Match.value(model.tab).pipe(
              Match.when("profile", () => Profile(h, look, model)),
              Match.when("notifications", () => Notifications(h, look, model)),
              Match.orElse(() => Appearance(h, look, model))
            )
          }),
          HStackTui(h, look, {
            justify: "between",
            children: [
              TextTui(h, look, {
                tone: "muted",
                children: "tab next field  ←→ section  space toggle  ^s save"
              }),
              ButtonTui(h, look, { tone: "primary", label: "Save" })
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
    MovedTab: ($, { delta }) =>
      $.evolve({
        tab: (tab) =>
          tabs[(tabs.indexOf(tab) + delta + tabs.length) % tabs.length] ??
          "profile",
        focus: 0
      }),
    FocusedNext: ($) =>
      $.evolve({
        focus: (focus) => (focus + 1) % fieldCounts[$.model.tab]
      }),
    Toggled: ($) =>
      Match.value($.model.tab).pipe(
        Match.when("notifications", () =>
          $.evolve({
            notifications: (values) =>
              values.map((value, index) =>
                Match.value(index === $.model.focus).pipe(
                  Match.when(true, () => !value),
                  Match.orElse(() => value)
                )
              ),
            dirty: true
          })
        ),
        Match.when("appearance", () =>
          $.evolve({
            density: (density) =>
              Match.value(density).pipe(
                Match.when("comfortable", () => "compact"),
                Match.orElse(() => "comfortable")
              ),
            dirty: true
          })
        ),
        Match.orElse(() => $.model)
      ),
    Saved: ($) => $.evolve({ dirty: false })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "tab", message: Msg.FocusedNext() },
      { key: "left", message: Msg.MovedTab({ delta: -1 }) },
      { key: "right", message: Msg.MovedTab({ delta: 1 }) },
      { key: "space", message: Msg.Toggled() },
      { key: "s", ctrl: true, message: Msg.Saved() }
    ])
  ],
  view
})
