import type { OpenTui } from "@effect/ui-opentui"
import { AvatarTui } from "@weft/components/avatar-tui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { TabsTui } from "@weft/components/tabs-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"

export const SettingsTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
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
            TextTui(h, look, {
              weight: "semibold",
              children: "◆ weft  Settings"
            }),
            TextTui(h, look, { tone: "accent", children: "● Unsaved changes" })
          )
      ]
    }),
    TabsTui(h, look, {
      value: "profile",
      tabs: [
        {
          value: "profile",
          label: "Profile",
          content: "Your name, bio and language, as teammates see them."
        },
        { value: "notifications", label: "Notifications" },
        { value: "appearance", label: "Appearance" }
      ]
    }),
    SectionTui(h, look, {
      surface: "card",
      pad: "2",
      gap: "2",
      children: [
        h.box
          .style({ flexDirection: "row", gap: 2, alignItems: "center" })
          .children(
            AvatarTui(h, look, { name: "Ada Lovelace" }),
            h.box
              .style({ flexDirection: "column" })
              .children(
                TextTui(h, look, {
                  weight: "semibold",
                  children: "Ada Lovelace"
                }),
                TextTui(h, look, { tone: "muted", children: "ada@example.com" })
              )
          ),
        h.box.style({ flexDirection: "row", gap: 4, width: "100%" }).children(
          h.box
            .style({
              flexDirection: "column",
              gap: 1,
              flexGrow: 1,
              flexBasis: 0
            })
            .children(
              FieldTui(h, look, {
                label: "Display name",
                value: "Ada Lovelace",
                focused: true
              }),
              SelectTui(h, look, {
                label: "Language",
                value: "en",
                items: [
                  { value: "en", label: "English" },
                  { value: "fr", label: "Français" },
                  { value: "ja", label: "日本語" }
                ]
              })
            ),
          h.box
            .style({ flexDirection: "column", flexGrow: 1, flexBasis: 0 })
            .children(
              FieldTui(h, look, {
                label: "Bio",
                value: "Writes the first programs.",
                description: "Shown on your profile and next to your comments."
              })
            )
        )
      ]
    }),
    h.box
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      })
      .children(
        TextTui(h, look, {
          tone: "muted",
          children: "tab next field  ←→ section  ^s save  q quit"
        }),
        ButtonTui(h, look, { tone: "primary", label: "Save" })
      )
  )
