import { AvatarReact } from "@weft/components/avatar-react"
import { ButtonReact } from "@weft/components/button-react"
import { FieldReact } from "@weft/components/field-react"
import { RadioGroupReact } from "@weft/components/radio-group-react"
import { SectionReact } from "@weft/components/section-react"
import { SelectReact } from "@weft/components/select-react"
import { HStackReact, VStackReact } from "@weft/components/stack-react"
import { SwitchReact } from "@weft/components/switch-react"
import { TabsReact } from "@weft/components/tabs-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Account settings"
export const order = 1

const notifications = [
  {
    key: "mentions",
    label: "Mentions",
    description: "When someone @mentions you or replies to your thread."
  },
  {
    key: "digest",
    label: "Weekly digest",
    description: "A Monday summary of what changed in your projects."
  },
  {
    key: "product",
    label: "Product updates",
    description: "New features and the occasional survey."
  }
]

export const SettingsAccount = () => {
  const [tab, setTab] = useState("profile")
  const [name, setName] = useState("Ada Lovelace")
  const [bio, setBio] = useState("Writes the first programs.")
  const [language, setLanguage] = useState<string | null>("en")
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    mentions: true,
    digest: true,
    product: false
  })
  const [density, setDensity] = useState<string | null>("comfortable")
  const [saved, setSaved] = useState(false)
  const edit =
    <A,>(set: (value: A) => void) =>
    (value: A) => {
      set(value)
      setSaved(false)
    }
  return (
    <SectionReact
      as="div"
      surface="card"
      pad="6"
      gap="6"
      style={{ width: "100%" }}
    >
      <HStackReact justify="between" align="center" gap="3" wrap>
        <VStackReact gap="1">
          <TextReact as="h2" size="5" weight="semibold">
            Settings
          </TextReact>
          <TextReact as="p" size="2" tone="muted">
            Manage your profile and how Weft talks to you.
          </TextReact>
        </VStackReact>
        <HStackReact gap="3" align="center">
          <TextReact size="2" tone="muted">
            {(saved && "All changes saved") || "Unsaved changes"}
          </TextReact>
          <ButtonReact tone="primary" onClick={() => setSaved(true)}>
            Save
          </ButtonReact>
        </HStackReact>
      </HStackReact>
      <TabsReact
        label="Settings sections"
        value={tab}
        onValueChange={(value) => setTab(String(value))}
        tabs={[
          {
            value: "profile",
            label: "Profile",
            content: (
              <VStackReact gap="4">
                <HStackReact gap="3" align="center">
                  <AvatarReact name={name} size="3" />
                  <VStackReact gap="1">
                    <TextReact weight="medium">{name}</TextReact>
                    <TextReact size="2" tone="muted">
                      ada@example.com
                    </TextReact>
                  </VStackReact>
                </HStackReact>
                <FieldReact
                  label="Display name"
                  value={name}
                  onValueChange={edit(setName)}
                />
                <FieldReact
                  label="Bio"
                  description="Shown on your profile and next to your comments."
                  value={bio}
                  onValueChange={edit(setBio)}
                />
                <SelectReact
                  label="Language"
                  value={language}
                  items={[
                    { value: "en", label: "English" },
                    { value: "fr", label: "Français" },
                    { value: "ja", label: "日本語" }
                  ]}
                  onValueChange={edit(setLanguage)}
                />
              </VStackReact>
            )
          },
          {
            value: "notifications",
            label: "Notifications",
            content: (
              <VStackReact gap="4">
                {notifications.map((item) => (
                  <VStackReact key={item.key} gap="1">
                    <SwitchReact
                      label={item.label}
                      checked={enabled[item.key]}
                      onCheckedChange={edit((checked: boolean) =>
                        setEnabled({ ...enabled, [item.key]: checked })
                      )}
                    />
                    <TextReact size="2" tone="muted">
                      {item.description}
                    </TextReact>
                  </VStackReact>
                ))}
              </VStackReact>
            )
          },
          {
            value: "appearance",
            label: "Appearance",
            content: (
              <RadioGroupReact
                label="Density"
                value={density}
                items={[
                  { value: "comfortable", label: "Comfortable" },
                  { value: "compact", label: "Compact" }
                ]}
                onValueChange={edit(setDensity)}
              />
            )
          }
        ]}
      />
    </SectionReact>
  )
}
