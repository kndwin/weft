import { FieldReactNative } from "@weft/components/field-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import {
  HStackReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { SwitchReactNative } from "@weft/components/switch-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import { ToggleGroupReactNative } from "@weft/components/toggle-group-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { Fragment, useState } from "react"
import { Pressable } from "react-native"

const toggles = [
  { label: "Email", description: "Replies and mentions, as they happen." },
  { label: "Push", description: "On this device, when the app is closed." },
  { label: "Weekly digest", description: "One summary every Monday." }
]

const defaults: ReadonlyArray<boolean> = [true, false, true]

const getSavedText = (saved: boolean) => {
  if (saved) {
    return "Changes saved."
  }
  return "Changes apply when you save."
}

const getToggled = (values: ReadonlyArray<boolean>, at: number) =>
  values.map((value, index) => (index === at) !== value)

export const SettingsDialog = ({ look }: { readonly look: Look }) => {
  const section = "notifications"
  const [checked, setChecked] = useState(defaults)
  const [saved, setSaved] = useState(false)
  return (
    <VStackReactNative look={look} gap="4">
      <HStackReactNative look={look} justify="between">
        <Pressable
          onPress={() => {
            setChecked(defaults)
            setSaved(false)
          }}
        >
          <TextReactNative look={look} tone="accent">
            Cancel
          </TextReactNative>
        </Pressable>
        <TextReactNative look={look} weight="semibold">
          Preferences
        </TextReactNative>
        <Pressable onPress={() => setSaved(true)}>
          <TextReactNative look={look} tone="accent" weight="semibold">
            Save
          </TextReactNative>
        </Pressable>
      </HStackReactNative>
      <FieldReactNative look={look} value="" placeholder="Search settings" />
      <ToggleGroupReactNative
        look={look}
        size="1"
        label="Preference sections"
        value={[section]}
        items={[
          { value: "general", label: "General" },
          { value: "notifications", label: "Alerts" },
          { value: "privacy", label: "Privacy" },
          { value: "shortcuts", label: "Keys" }
        ]}
      />
      <VStackReactNative look={look} gap="2">
        <VStackReactNative look={look} padX="1">
          <TextReactNative look={look} size="1" tone="muted" caps>
            Notifications
          </TextReactNative>
        </VStackReactNative>
        <SectionReactNative look={look} surface="card" pad="4" gap="0">
          {toggles.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 && <SeparatorReactNative look={look} />}
              <VStackReactNative look={look} gap="1">
                <SwitchReactNative
                  look={look}
                  label={item.label}
                  checked={checked[index] === true}
                  onCheckedChange={() => {
                    setChecked((values) => getToggled(values, index))
                    setSaved(false)
                  }}
                />
                <TextReactNative look={look} size="1" tone="muted">
                  {item.description}
                </TextReactNative>
              </VStackReactNative>
            </Fragment>
          ))}
        </SectionReactNative>
        <VStackReactNative look={look} padX="1">
          <TextReactNative look={look} size="1" tone="muted">
            {getSavedText(saved)}
          </TextReactNative>
        </VStackReactNative>
      </VStackReactNative>
    </VStackReactNative>
  )
}
