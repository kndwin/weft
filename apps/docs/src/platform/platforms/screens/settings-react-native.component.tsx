import { AvatarReactNative } from "@weft/components/avatar-react-native"
import { ButtonReactNative } from "@weft/components/button-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { RadioGroupReactNative } from "@weft/components/radio-group-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SelectReactNative } from "@weft/components/select-react-native"
import {
  HStackReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { SwitchReactNative } from "@weft/components/switch-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import type { ReactNode } from "react"
import { useState } from "react"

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

const getStatus = (dirty: boolean) => {
  if (dirty) {
    return "Unsaved changes"
  }
  return "All changes saved"
}

const getToggled = (values: ReadonlyArray<boolean>, at: number) =>
  values.map((value, index) => (index === at) !== value)

const Group = ({
  look,
  title,
  children
}: {
  readonly look: Look
  readonly title: string
  readonly children: ReactNode
}) => (
  <VStackReactNative look={look} gap="2">
    <VStackReactNative look={look} padX="1">
      <TextReactNative look={look} size="1" tone="muted" caps>
        {title}
      </TextReactNative>
    </VStackReactNative>
    <SectionReactNative look={look} surface="card" pad="4" gap="4">
      {children}
    </SectionReactNative>
  </VStackReactNative>
)

export const Settings = ({ look }: { readonly look: Look }) => {
  const displayName = "Ada Lovelace"
  const bio = "Writes the first programs."
  const language = "en"
  const [checked, setChecked] = useState<ReadonlyArray<boolean>>([
    true,
    true,
    false
  ])
  const [density, setDensity] = useState("comfortable")
  const [dirty, setDirty] = useState(true)
  return (
    <VStackReactNative look={look} gap="6">
      <HStackReactNative look={look} justify="between">
        <VStackReactNative look={look}>
          <TextReactNative look={look} size="6" weight="semibold">
            Settings
          </TextReactNative>
          <TextReactNative look={look} size="1" tone="muted">
            {getStatus(dirty)}
          </TextReactNative>
        </VStackReactNative>
        <ButtonReactNative
          look={look}
          tone="primary"
          size="1"
          label="Save"
          onPress={() => setDirty(false)}
        />
      </HStackReactNative>
      <SectionReactNative look={look} surface="card" pad="4">
        <HStackReactNative look={look} gap="3">
          <AvatarReactNative look={look} name={displayName} size="3" />
          <VStackReactNative look={look} gap="1">
            <TextReactNative look={look} weight="semibold">
              {displayName}
            </TextReactNative>
            <TextReactNative look={look} size="2" tone="muted">
              ada@example.com
            </TextReactNative>
          </VStackReactNative>
        </HStackReactNative>
      </SectionReactNative>
      <Group look={look} title="Profile">
        <FieldReactNative
          look={look}
          label="Display name"
          value={displayName}
          focused
        />
        <FieldReactNative
          look={look}
          label="Bio"
          value={bio}
          description="Shown on your profile and next to your comments."
        />
        <SelectReactNative
          look={look}
          label="Language"
          value={language}
          items={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" }
          ]}
        />
      </Group>
      <Group look={look} title="Notifications">
        {notifications.map((item, index) => (
          <VStackReactNative key={item.label} look={look} gap="1">
            <SwitchReactNative
              look={look}
              label={item.label}
              checked={checked[index] === true}
              onCheckedChange={() => {
                setChecked((values) => getToggled(values, index))
                setDirty(true)
              }}
            />
            <TextReactNative look={look} size="1" tone="muted">
              {item.description}
            </TextReactNative>
          </VStackReactNative>
        ))}
      </Group>
      <Group look={look} title="Appearance">
        <RadioGroupReactNative
          look={look}
          label="Density"
          value={density}
          items={[
            { value: "comfortable", label: "Comfortable" },
            { value: "compact", label: "Compact" }
          ]}
          onValueChange={(value) => {
            setDensity(value)
            setDirty(true)
          }}
        />
      </Group>
    </VStackReactNative>
  )
}
