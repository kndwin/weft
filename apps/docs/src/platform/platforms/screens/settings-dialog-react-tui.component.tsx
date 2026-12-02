import { useKeyboard } from "@opentui/react"
import { DialogReactTui } from "@weft/components/dialog-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SeparatorReactTui } from "@weft/components/separator-react-tui"
import { SwitchReactTui } from "@weft/components/switch-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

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

const getSavedText = (saves: number) => {
  if (saves === 0) {
    return "Preferences not saved yet."
  }
  if (saves === 1) {
    return "Preferences saved once."
  }
  return `Preferences saved ${saves} times.`
}

const getToggled = (values: ReadonlyArray<boolean>, at: number) =>
  values.map((value, index) => (index === at) !== value)

const SectionLink = ({
  look,
  label,
  active
}: {
  readonly look: Look
  readonly label: string
  readonly active: boolean
}) => {
  if (active) {
    return (
      <TextReactTui look={look} tone="accent" weight="semibold">
        {`▸ ${label}`}
      </TextReactTui>
    )
  }
  return (
    <TextReactTui look={look} tone="muted">
      {`  ${label}`}
    </TextReactTui>
  )
}

const Pane = ({
  look,
  section,
  focus,
  checked
}: {
  readonly look: Look
  readonly section: number
  readonly focus: number
  readonly checked: ReadonlyArray<boolean>
}) => {
  if (sections[section]?.value !== "notifications") {
    return (
      <TextReactTui look={look} tone="muted">
        Nothing to change here yet.
      </TextReactTui>
    )
  }
  return (
    <>
      {toggles.map((toggle, index) => (
        <box key={toggle.label} style={{ flexDirection: "column" }}>
          <SwitchReactTui
            look={look}
            label={toggle.label}
            checked={checked[index] === true}
            focused={index === focus}
          />
          <box style={{ paddingLeft: 5 }}>
            <TextReactTui look={look} tone="muted">
              {toggle.description}
            </TextReactTui>
          </box>
        </box>
      ))}
    </>
  )
}

export const SettingsDialog = ({ look }: { readonly look: Look }) => {
  const [section, setSection] = useState(1)
  const [focus, setFocus] = useState(1)
  const [checked, setChecked] = useState<ReadonlyArray<boolean>>([
    true,
    false,
    true
  ])
  const [saves, setSaves] = useState(1)
  useKeyboard((key) => {
    if (key.name === "up") {
      setSection((at) => (at - 1 + sections.length) % sections.length)
      setFocus(0)
    }
    if (key.name === "down") {
      setSection((at) => (at + 1) % sections.length)
      setFocus(0)
    }
    if (key.name === "tab") {
      setFocus((at) => (at + 1) % toggles.length)
    }
    if (key.name === "space" && sections[section]?.value === "notifications") {
      setChecked((values) => getToggled(values, focus))
    }
    if (key.name === "return") {
      setSaves((count) => count + 1)
    }
  })
  return (
    <box style={{ flexDirection: "column", gap: 1, width: "100%" }}>
      <SectionReactTui look={look} surface="muted">
        <box
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingX: 1
          }}
        >
          <TextReactTui look={look} weight="semibold">
            {"◆ weft  Inbox"}
          </TextReactTui>
          <TextReactTui look={look} tone="muted">
            {getSavedText(saves)}
          </TextReactTui>
        </box>
      </SectionReactTui>
      <box style={{ flexDirection: "row", justifyContent: "center" }}>
        <DialogReactTui
          look={look}
          wide
          closable
          title="Preferences"
          description="Changes apply when you save."
          actions={[
            { label: "Cancel" },
            { label: "Save", tone: "primary", focused: true }
          ]}
        >
          <box
            style={{ flexDirection: "row", gap: 2, alignItems: "flex-start" }}
          >
            <box style={{ flexDirection: "column", width: 24, flexShrink: 0 }}>
              <FieldReactTui
                look={look}
                label="Search settings"
                value=""
                placeholder="e.g. digest"
              />
              <box style={{ flexDirection: "column", marginTop: 1 }}>
                {sections.map((item, index) => (
                  <SectionLink
                    key={item.value}
                    look={look}
                    label={item.label}
                    active={index === section}
                  />
                ))}
              </box>
            </box>
            <box
              style={{
                flexDirection: "column",
                gap: 1,
                flexGrow: 1,
                flexBasis: 0
              }}
            >
              <TextReactTui look={look} weight="semibold">
                {sections[section]?.label ?? ""}
              </TextReactTui>
              <SeparatorReactTui look={look} />
              <Pane
                look={look}
                section={section}
                focus={focus}
                checked={checked}
              />
            </box>
          </box>
        </DialogReactTui>
      </box>
      <TextReactTui look={look} tone="muted">
        {"↑↓ section  tab next control  space toggle  ⏎ save"}
      </TextReactTui>
    </box>
  )
}
