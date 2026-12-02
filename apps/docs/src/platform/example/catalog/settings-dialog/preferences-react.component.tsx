import { ButtonReact } from "@weft/components/button-react"
import { DialogReact } from "@weft/components/dialog-react"
import { FieldReact } from "@weft/components/field-react"
import { RadioGroupReact } from "@weft/components/radio-group-react"
import { SelectReact } from "@weft/components/select-react"
import { SeparatorReact } from "@weft/components/separator-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { SwitchReact } from "@weft/components/switch-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Preferences dialog"
export const order = 1

const sections = [
  { value: "general", label: "General", keywords: ["language", "start page"] },
  {
    value: "notifications",
    label: "Notifications",
    keywords: ["email", "push", "digest"]
  },
  {
    value: "privacy",
    label: "Privacy",
    keywords: ["analytics", "public profile"]
  },
  { value: "shortcuts", label: "Shortcuts", keywords: ["vim", "keyboard"] }
]

const toggles: Record<
  string,
  ReadonlyArray<{ key: string; label: string; description: string }>
> = {
  general: [],
  notifications: [
    {
      key: "email",
      label: "Email",
      description: "Replies and mentions, as they happen."
    },
    {
      key: "push",
      label: "Push",
      description: "On this device, when the app is closed."
    },
    {
      key: "digest",
      label: "Weekly digest",
      description: "One summary every Monday."
    }
  ],
  privacy: [
    {
      key: "analytics",
      label: "Usage analytics",
      description: "Share anonymous usage to help improve Weft."
    },
    {
      key: "profile",
      label: "Public profile",
      description: "Let people outside your workspace see your name."
    }
  ],
  shortcuts: [
    {
      key: "vim",
      label: "Vim keys",
      description: "Move through lists with j and k."
    }
  ]
}

const savedMessages: Record<number, string> = {
  0: "Open the dialog to change your preferences.",
  1: "Preferences saved once."
}

export const PreferencesDialog = () => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [section, setSection] = useState("general")
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    email: true,
    push: false,
    digest: true,
    analytics: false,
    profile: true,
    vim: false
  })
  const [language, setLanguage] = useState<string | null>("en")
  const [start, setStart] = useState<string | null>("inbox")
  const [saved, setSaved] = useState(0)
  const search = query.trim().toLowerCase()
  const matches = sections.filter(
    (s) =>
      search === "" ||
      s.label.toLowerCase().includes(search) ||
      s.keywords.some((k) => k.includes(search))
  )
  const changeOpen = (next: boolean) => {
    setOpen(next)
    setQuery("")
  }
  return (
    <VStackReact gap="3" align="center">
      <TextReact as="p" size="2" tone="muted">
        {savedMessages[saved] || `Preferences saved ${saved} times.`}
      </TextReact>
      <DialogReact
        wide
        open={open}
        onOpenChange={changeOpen}
        trigger="Preferences"
        title="Preferences"
        description="Changes apply when you save."
        footer={
          <>
            <ButtonReact onClick={() => changeOpen(false)}>Cancel</ButtonReact>
            <ButtonReact
              tone="primary"
              onClick={() => {
                setOpen(false)
                setSaved(saved + 1)
              }}
            >
              Save
            </ButtonReact>
          </>
        }
      >
        <HStackReact gap="6" align="start" wrap>
          <VStackReact
            as="nav"
            gap="2"
            aria-label="Preference sections"
            style={{ flex: "0 0 11rem" }}
          >
            <FieldReact
              label="Search settings"
              placeholder="e.g. digest"
              value={query}
              onValueChange={setQuery}
            />
            {matches.length === 0 && (
              <TextReact as="p" size="2" tone="muted">
                No settings match.
              </TextReact>
            )}
            {matches.map((s) => (
              <ButtonReact
                key={s.value}
                tone="ghost"
                size="1"
                fill
                pressed={section === s.value}
                onClick={() => setSection(s.value)}
              >
                {s.label}
              </ButtonReact>
            ))}
          </VStackReact>
          <StackItemReact grow style={{ flexBasis: "16rem" }}>
            <VStackReact as="section" gap="4">
              <TextReact as="h3" weight="semibold">
                {sections.find((s) => s.value === section)?.label}
              </TextReact>
              <SeparatorReact />
              {section === "general" && (
                <>
                  <SelectReact
                    label="Language"
                    value={language}
                    items={[
                      { value: "en", label: "English" },
                      { value: "de", label: "Deutsch" },
                      { value: "pt", label: "Português" }
                    ]}
                    onValueChange={setLanguage}
                  />
                  <RadioGroupReact
                    label="Start page"
                    value={start}
                    items={[
                      { value: "inbox", label: "Inbox" },
                      { value: "projects", label: "Projects" },
                      { value: "last", label: "Where I left off" }
                    ]}
                    onValueChange={setStart}
                  />
                </>
              )}
              {(toggles[section] ?? []).map((toggle) => (
                <VStackReact key={toggle.key} gap="1">
                  <SwitchReact
                    label={toggle.label}
                    checked={enabled[toggle.key]}
                    onCheckedChange={(checked) =>
                      setEnabled({ ...enabled, [toggle.key]: checked })
                    }
                  />
                  <TextReact size="1" tone="muted">
                    {toggle.description}
                  </TextReact>
                </VStackReact>
              ))}
              {section === "shortcuts" && (
                <HStackReact justify="between" gap="2">
                  <TextReact size="2" weight="medium">
                    Command palette
                  </TextReact>
                  <TextReact as="kbd" size="2" mono tone="muted">
                    ⌘ K
                  </TextReact>
                </HStackReact>
              )}
            </VStackReact>
          </StackItemReact>
        </HStackReact>
      </DialogReact>
    </VStackReact>
  )
}
