import type * as UiNative from "@effect/ui-native/Native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { SwitchNative } from "@weft/components/switch-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/ResolveSchema"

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

const Toggle = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  item: (typeof toggles)[number]
) =>
  h.view
    .style({ flexDirection: "column", gap: 4 })
    .children(
      SwitchNative(h, look, { label: item.label, checked: item.checked }),
      TextNative(h, look, {
        size: "1",
        tone: "muted",
        children: item.description
      })
    )

export const SettingsDialogNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 20 }).children(
    h.view
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      })
      .children(
        TextNative(h, look, { tone: "accent", children: "Cancel" }),
        TextNative(h, look, { weight: "semibold", children: "Preferences" }),
        TextNative(h, look, {
          tone: "accent",
          weight: "semibold",
          children: "Save"
        })
      ),
    FieldNative(h, look, { value: "", placeholder: "Search settings" }),
    ToggleGroupNative(h, look, {
      size: "1",
      label: "Preference sections",
      value: ["notifications"],
      items: [
        { value: "general", label: "General" },
        { value: "notifications", label: "Alerts" },
        { value: "privacy", label: "Privacy" },
        { value: "shortcuts", label: "Keys" }
      ]
    }),
    h.view.style({ flexDirection: "column", gap: 8 }).children(
      h.view
        .style({ paddingHorizontal: 4 })
        .children(
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            caps: true,
            children: "Notifications"
          })
        ),
      SectionNative(h, look, {
        surface: "card",
        pad: "4",
        gap: "0",
        children: toggles
          .flatMap((item) => [SeparatorNative(h, look), Toggle(h, look, item)])
          .slice(1)
      }),
      h.view
        .style({ paddingHorizontal: 4 })
        .children(
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            children: "Changes apply when you save."
          })
        )
    )
  )
