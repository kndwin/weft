import { useKeyboard } from "@opentui/react"
import { AvatarReactTui } from "@weft/components/avatar-react-tui"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { RadioGroupReactTui } from "@weft/components/radio-group-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SelectReactTui } from "@weft/components/select-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { SwitchReactTui } from "@weft/components/switch-react-tui"
import { TabsReactTui } from "@weft/components/tabs-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

const tabs = ["profile", "notifications", "appearance"] as const

type Tab = (typeof tabs)[number]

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

const languages = [
  { value: "en", label: "English" },
  { value: "fr", label: "Français" },
  { value: "ja", label: "日本語" }
]

const nextDensity: Record<string, string> = {
  comfortable: "compact",
  compact: "comfortable"
}

const getMovedTab = (tab: Tab, delta: number) =>
  tabs[(tabs.indexOf(tab) + delta + tabs.length) % tabs.length] ?? "profile"

const getToggled = (values: ReadonlyArray<boolean>, at: number) =>
  values.map((value, index) => (index === at) !== value)

const Profile = ({
  look,
  focus,
  displayName,
  bio,
  language
}: {
  readonly look: Look
  readonly focus: number
  readonly displayName: string
  readonly bio: string
  readonly language: string
}) => (
  <>
    <HStackReactTui look={look} gap="4">
      <AvatarReactTui look={look} name={displayName} />
      <VStackReactTui look={look}>
        <TextReactTui look={look} weight="semibold">
          {displayName}
        </TextReactTui>
        <TextReactTui look={look} tone="muted">
          ada@example.com
        </TextReactTui>
      </VStackReactTui>
    </HStackReactTui>
    <HStackReactTui look={look} align="stretch" gap="12">
      <StackItemReactTui look={look} even>
        <VStackReactTui look={look} gap="2">
          <FieldReactTui
            look={look}
            label="Display name"
            value={displayName}
            focused={focus === 0}
          />
          <SelectReactTui
            look={look}
            label="Language"
            value={language}
            items={languages}
            focused={focus === 1}
          />
        </VStackReactTui>
      </StackItemReactTui>
      <StackItemReactTui look={look} even>
        <FieldReactTui
          look={look}
          label="Bio"
          value={bio}
          description="Shown on your profile and next to your comments."
          focused={focus === 2}
        />
      </StackItemReactTui>
    </HStackReactTui>
  </>
)

const Notifications = ({
  look,
  focus,
  checked
}: {
  readonly look: Look
  readonly focus: number
  readonly checked: ReadonlyArray<boolean>
}) => (
  <>
    {notifications.map((item, index) => (
      <VStackReactTui key={item.label} look={look}>
        <SwitchReactTui
          look={look}
          label={item.label}
          checked={checked[index] === true}
          focused={focus === index}
        />
        <VStackReactTui look={look} padX="12">
          <VStackReactTui look={look} padX="2">
            <TextReactTui look={look} tone="muted">
              {item.description}
            </TextReactTui>
          </VStackReactTui>
        </VStackReactTui>
      </VStackReactTui>
    ))}
  </>
)

const Appearance = ({
  look,
  density
}: {
  readonly look: Look
  readonly density: string
}) => (
  <RadioGroupReactTui
    look={look}
    label="Density"
    value={density}
    items={densities}
    focused={density}
  />
)

const panes = {
  profile: Profile,
  notifications: Notifications,
  appearance: Appearance
}

const SaveStatus = ({
  look,
  dirty
}: {
  readonly look: Look
  readonly dirty: boolean
}) => {
  if (dirty) {
    return (
      <TextReactTui look={look} tone="accent">
        ● Unsaved changes
      </TextReactTui>
    )
  }
  return (
    <TextReactTui look={look} tone="muted">
      ✓ All changes saved
    </TextReactTui>
  )
}

export const Settings = ({ look }: { readonly look: Look }) => {
  const displayName = "Ada Lovelace"
  const bio = "Writes the first programs."
  const language = "en"
  const [tab, setTab] = useState<Tab>("profile")
  const [focus, setFocus] = useState(0)
  const [checked, setChecked] = useState<ReadonlyArray<boolean>>([
    true,
    true,
    false
  ])
  const [density, setDensity] = useState("comfortable")
  const [dirty, setDirty] = useState(true)
  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocus((at) => (at + 1) % fieldCounts[tab])
    }
    if (key.name === "left") {
      setTab((at) => getMovedTab(at, -1))
      setFocus(0)
    }
    if (key.name === "right") {
      setTab((at) => getMovedTab(at, 1))
      setFocus(0)
    }
    if (key.name === "space" && tab === "notifications") {
      setChecked((values) => getToggled(values, focus))
      setDirty(true)
    }
    if (key.name === "space" && tab === "appearance") {
      setDensity((at) => nextDensity[at] ?? "comfortable")
      setDirty(true)
    }
    if (key.name === "s" && key.ctrl) {
      setDirty(false)
    }
  })
  const Pane = panes[tab]
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <SectionReactTui look={look} surface="muted">
          <HStackReactTui
            look={look}
            align="stretch"
            justify="between"
            padX="2"
          >
            <TextReactTui look={look} weight="semibold">
              {"◆ weft  Settings"}
            </TextReactTui>
            <SaveStatus look={look} dirty={dirty} />
          </HStackReactTui>
        </SectionReactTui>
        <TabsReactTui
          look={look}
          value={tab}
          tabs={[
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
          ]}
        />
        <SectionReactTui look={look} surface="card" pad="2" gap="2">
          <Pane
            look={look}
            focus={focus}
            displayName={displayName}
            bio={bio}
            language={language}
            checked={checked}
            density={density}
          />
        </SectionReactTui>
        <HStackReactTui look={look} justify="between">
          <TextReactTui look={look} tone="muted">
            {"tab next field  ←→ section  space toggle  ^s save"}
          </TextReactTui>
          <ButtonReactTui look={look} tone="primary" label="Save" />
        </HStackReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
