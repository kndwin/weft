import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { DialogTui } from "@weft/components/dialog-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { SwitchTui } from "@weft/components/switch-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const sections = [
  { value: "general", label: "General" },
  { value: "notifications", label: "Notifications" },
  { value: "privacy", label: "Privacy" },
  { value: "shortcuts", label: "Shortcuts" }
] as const

const toggles = [
  { label: "Email", description: "Replies and mentions, as they happen." },
  { label: "Push", description: "On this device, when the app is closed." },
  { label: "Weekly digest", description: "One summary every Monday." }
]

const Msg = UiSchema.TaggedEnum({
  MovedSection: { delta: Schema.Number },
  FocusedNext: {},
  Toggled: {},
  Saved: {}
})

const Model = Schema.Struct({
  section: Schema.Number,
  focus: Schema.Number,
  toggles: Schema.Array(Schema.Boolean),
  saves: Schema.Number
})

const Screen = OpenTui.component({
  name: "SettingsDialogScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  section: 1,
  focus: 1,
  toggles: [true, false, true],
  saves: 1
}

const SectionLink = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  active: boolean
) =>
  Match.value(active).pipe(
    Match.when(true, () =>
      TextTui(h, look, {
        tone: "accent",
        weight: "semibold",
        children: `▸ ${label}`
      })
    ),
    Match.orElse(() =>
      TextTui(h, look, { tone: "muted", children: `  ${label}` })
    )
  )

const Pane = <Msg>(h: OpenTui.H<Msg>, look: Look, model: typeof Model.Type) =>
  Match.value(sections[model.section]?.value).pipe(
    Match.when("notifications", () =>
      toggles.map((toggle, index) =>
        VStackTui(h, look, {
          children: [
            SwitchTui(h, look, {
              label: toggle.label,
              checked: model.toggles[index] === true,
              focused: index === model.focus
            }),
            TextTui(h, look, {
              tone: "muted",
              children: `     ${toggle.description}`
            })
          ]
        })
      )
    ),
    Match.orElse(() => [
      TextTui(h, look, {
        tone: "muted",
        children: "Nothing to change here yet."
      })
    ])
  )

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
                justify: "between",
                align: "stretch",
                padX: "2",
                children: [
                  TextTui(h, look, {
                    weight: "semibold",
                    children: "◆ weft  Inbox"
                  }),
                  TextTui(h, look, {
                    tone: "muted",
                    children: Match.value(model.saves).pipe(
                      Match.when(0, () => "Preferences not saved yet."),
                      Match.when(1, () => "Preferences saved once."),
                      Match.orElse(
                        (saves) => `Preferences saved ${saves} times.`
                      )
                    )
                  })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            justify: "center",
            align: "stretch",
            children: [
              DialogTui(h, look, {
                wide: true,
                closable: true,
                title: "Preferences",
                description: "Changes apply when you save.",
                children: [
                  HStackTui(h, look, {
                    gap: "4",
                    align: "start",
                    children: [
                      StackItemTui(h, look, {
                        size: "sidebar",
                        children: [
                          VStackTui(h, look, {
                            gap: "2",
                            children: [
                              FieldTui(h, look, {
                                label: "Search settings",
                                value: "",
                                placeholder: "e.g. digest"
                              }),
                              VStackTui(h, look, {
                                children: sections.map((section, index) =>
                                  SectionLink(
                                    h,
                                    look,
                                    section.label,
                                    index === model.section
                                  )
                                )
                              })
                            ]
                          })
                        ]
                      }),
                      StackItemTui(h, look, {
                        even: true,
                        children: [
                          VStackTui(h, look, {
                            gap: "2",
                            children: [
                              TextTui(h, look, {
                                weight: "semibold",
                                children: sections[model.section]?.label ?? ""
                              }),
                              SeparatorTui(h, look),
                              ...Pane(h, look, model)
                            ]
                          })
                        ]
                      })
                    ]
                  })
                ],
                actions: [
                  { label: "Cancel" },
                  { label: "Save", tone: "primary", focused: true }
                ]
              })
            ]
          }),
          TextTui(h, look, {
            tone: "muted",
            children: "↑↓ section  tab next control  space toggle  ⏎ save"
          })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    MovedSection: ($, { delta }) =>
      $.evolve({
        section: (section) =>
          (section + delta + sections.length) % sections.length,
        focus: 0
      }),
    FocusedNext: ($) =>
      $.evolve({ focus: (focus) => (focus + 1) % toggles.length }),
    Toggled: ($) =>
      Match.value(sections[$.model.section]?.value).pipe(
        Match.when("notifications", () =>
          $.evolve({
            toggles: (values) =>
              values.map((value, index) =>
                Match.value(index === $.model.focus).pipe(
                  Match.when(true, () => !value),
                  Match.orElse(() => value)
                )
              )
          })
        ),
        Match.orElse(() => $.model)
      ),
    Saved: ($) => $.evolve({ saves: (saves) => saves + 1 })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "up", message: Msg.MovedSection({ delta: -1 }) },
      { key: "down", message: Msg.MovedSection({ delta: 1 }) },
      { key: "tab", message: Msg.FocusedNext() },
      { key: "space", message: Msg.Toggled() },
      { key: "return", message: Msg.Saved() }
    ])
  ],
  view
})
