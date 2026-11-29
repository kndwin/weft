import type { OpenTui } from "@effect/ui-opentui"
import { DialogTui } from "@weft/components/dialog-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { SwitchTui } from "@weft/components/switch-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const sections = [
  { value: "general", label: "General" },
  { value: "notifications", label: "Notifications" },
  { value: "privacy", label: "Privacy" },
  { value: "shortcuts", label: "Shortcuts" }
]

const toggles = [
  {
    label: "Email",
    description: "Replies and mentions, as they happen.",
    checked: true
  },
  {
    label: "Push",
    description: "On this device, when the app is closed.",
    checked: false
  },
  {
    label: "Weekly digest",
    description: "One summary every Monday.",
    checked: true
  }
]

export const SettingsDialogTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", gap: 1, width: "100%" }).children(
    SectionTui(h, look, {
      surface: "muted",
      children: [
        h.box
          .style({
            flexDirection: "row",
            justifyContent: "space-between",
            paddingX: 1
          })
          .children(
            TextTui(h, look, { weight: "semibold", children: "◆ weft  Inbox" }),
            TextTui(h, look, {
              tone: "muted",
              children: "Preferences saved once."
            })
          )
      ]
    }),
    h.box.style({ flexDirection: "row", justifyContent: "center" }).children(
      DialogTui(h, look, {
        wide: true,
        closable: true,
        title: "Preferences",
        description: "Changes apply when you save.",
        children: [
          h.box
            .style({ flexDirection: "row", gap: 2, alignItems: "flex-start" })
            .children(
              h.box
                .style({ flexDirection: "column", width: 24, flexShrink: 0 })
                .children(
                  FieldTui(h, look, {
                    label: "Search settings",
                    value: "",
                    placeholder: "e.g. digest"
                  }),
                  h.box
                    .style({ flexDirection: "column", marginTop: 1 })
                    .children(
                      ...sections.map((section) =>
                        Match.value(section.value === "notifications").pipe(
                          Match.when(true, () =>
                            TextTui(h, look, {
                              tone: "accent",
                              weight: "semibold",
                              children: `▸ ${section.label}`
                            })
                          ),
                          Match.orElse(() =>
                            TextTui(h, look, {
                              tone: "muted",
                              children: `  ${section.label}`
                            })
                          )
                        )
                      )
                    )
                ),
              h.box
                .style({
                  flexDirection: "column",
                  gap: 1,
                  flexGrow: 1,
                  flexBasis: 0
                })
                .children(
                  TextTui(h, look, {
                    weight: "semibold",
                    children: "Notifications"
                  }),
                  SeparatorTui(h, look),
                  ...toggles.map((toggle, index) =>
                    h.box
                      .style({ flexDirection: "column" })
                      .children(
                        SwitchTui(h, look, {
                          label: toggle.label,
                          checked: toggle.checked,
                          focused: index === 1
                        }),
                        h.box
                          .style({ paddingLeft: 5 })
                          .children(
                            TextTui(h, look, {
                              tone: "muted",
                              children: toggle.description
                            })
                          )
                      )
                  )
                )
            )
        ],
        actions: [
          { label: "Cancel" },
          { label: "Save", tone: "primary", focused: true }
        ]
      })
    ),
    TextTui(h, look, {
      tone: "muted",
      children: "↑↓ section  tab next control  space toggle  ⏎ save  esc close"
    })
  )
