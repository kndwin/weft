import type * as UiNative from "@effect/ui-native/Native"
import { AvatarNative } from "@weft/components/avatar-native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SwitchNative } from "@weft/components/switch-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"

const notifications = [
  {
    label: "Mentions",
    description: "When someone @mentions you or replies to your thread.",
    checked: true
  },
  {
    label: "Weekly digest",
    description: "A Monday summary of what changed in your projects.",
    checked: true
  },
  {
    label: "Product updates",
    description: "New features and the occasional survey.",
    checked: false
  }
]

const Group = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  title: string,
  children: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>>
) =>
  h.view
    .style({ flexDirection: "column", gap: 8 })
    .children(
      h.view
        .style({ paddingHorizontal: 4 })
        .children(
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            caps: true,
            children: title
          })
        ),
      SectionNative(h, look, { surface: "card", pad: "4", gap: "4", children })
    )

const Toggle = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  item: (typeof notifications)[number]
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

export const SettingsNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 20 }).children(
    h.view
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      })
      .children(
        h.view
          .style({ flexDirection: "column" })
          .children(
            TextNative(h, look, {
              size: "6",
              weight: "semibold",
              children: "Settings"
            }),
            TextNative(h, look, {
              size: "1",
              tone: "muted",
              children: "Unsaved changes"
            })
          ),
        ButtonNative(h, look, { tone: "primary", size: "1", label: "Save" })
      ),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      children: [
        h.view
          .style({ flexDirection: "row", gap: 12, alignItems: "center" })
          .children(
            AvatarNative(h, look, { name: "Ada Lovelace", size: "3" }),
            h.view
              .style({ flexDirection: "column", gap: 2 })
              .children(
                TextNative(h, look, {
                  weight: "semibold",
                  children: "Ada Lovelace"
                }),
                TextNative(h, look, {
                  size: "2",
                  tone: "muted",
                  children: "ada@example.com"
                })
              )
          )
      ]
    }),
    Group(h, look, "Profile", [
      FieldNative(h, look, {
        label: "Display name",
        value: "Ada Lovelace",
        focused: true
      }),
      FieldNative(h, look, {
        label: "Bio",
        value: "Writes the first programs.",
        description: "Shown on your profile and next to your comments."
      }),
      SelectNative(h, look, {
        label: "Language",
        value: "en",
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
      notifications.map((item) => Toggle(h, look, item))
    ),
    Group(h, look, "Appearance", [
      RadioGroupNative(h, look, {
        label: "Density",
        value: "comfortable",
        items: [
          { value: "comfortable", label: "Comfortable" },
          { value: "compact", label: "Compact" }
        ]
      })
    ])
  )
