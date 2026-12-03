import { ButtonReactNative } from "@weft/components/button-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import {
  HStackReactNative,
  StackItemReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { Pressable } from "react-native"

const tabs = ["Recents", "Browse", "Shared"] as const

type Tab = (typeof tabs)[number]

const folder = "components"

const parent = "packages"

const where = "weft/packages/components"

const files = [
  { name: "button.component.ts", size: 2, modified: "Tue" },
  { name: "contract.token.ts", size: 3, modified: "Today, 11:02" },
  { name: "select.component.ts", size: 4, modified: "Mon" }
]

type File = (typeof files)[number]

const total = files.reduce((sum, entry) => sum + entry.size, 0)

const FileRow = ({
  look,
  file,
  selected,
  onPress
}: {
  readonly look: Look
  readonly file: File
  readonly selected: boolean
  readonly onPress: () => void
}) => {
  const row = (
    <HStackReactNative look={look} justify="between" padX="3" padY="2">
      <VStackReactNative look={look} gap="1">
        <TextReactNative look={look} weight="medium">
          {file.name}
        </TextReactNative>
        <TextReactNative look={look} size="1" tone="muted">
          {`${file.size} KB · ${file.modified}`}
        </TextReactNative>
      </VStackReactNative>
      <TextReactNative look={look} tone="muted">
        ›
      </TextReactNative>
    </HStackReactNative>
  )
  if (selected) {
    return (
      <Pressable onPress={onPress}>
        <SectionReactNative look={look} surface="muted">
          {row}
        </SectionReactNative>
      </Pressable>
    )
  }
  return <Pressable onPress={onPress}>{row}</Pressable>
}

const Detail = ({
  look,
  label,
  value
}: {
  readonly look: Look
  readonly label: string
  readonly value: string
}) => (
  <HStackReactNative look={look} gap="3" align="stretch" justify="between">
    <TextReactNative look={look} tone="muted">
      {label}
    </TextReactNative>
    <TextReactNative look={look}>{value}</TextReactNative>
  </HStackReactNative>
)

const TabLabel = ({
  look,
  tab,
  active
}: {
  readonly look: Look
  readonly tab: Tab
  readonly active: boolean
}) => {
  if (active) {
    return (
      <TextReactNative look={look} size="1" weight="semibold" tone="accent">
        {tab}
      </TextReactNative>
    )
  }
  return (
    <TextReactNative look={look} size="1" tone="muted">
      {tab}
    </TextReactNative>
  )
}

const TabBar = ({
  look,
  active,
  onSelect
}: {
  readonly look: Look
  readonly active: Tab
  readonly onSelect: (tab: Tab) => void
}) => (
  <VStackReactNative look={look} gap="2">
    <SeparatorReactNative look={look} />
    <HStackReactNative look={look} align="stretch" justify="around">
      {tabs.map((tab) => (
        <Pressable key={tab} onPress={() => onSelect(tab)}>
          <TabLabel look={look} tab={tab} active={tab === active} />
        </Pressable>
      ))}
    </HStackReactNative>
  </VStackReactNative>
)

export const FileExplorer = ({ look }: { readonly look: Look }) => {
  const [selected, setSelected] = useState("contract.token.ts")
  const [tab, setTab] = useState<Tab>("Browse")
  const file = files.find((entry) => entry.name === selected)
  const details = [
    { label: "Kind", value: "TS" },
    { label: "Size", value: `${file?.size ?? 0} KB` },
    { label: "Modified", value: file?.modified ?? "" },
    { label: "Where", value: where }
  ]
  return (
    <VStackReactNative look={look} gap="4">
      <HStackReactNative look={look} justify="between">
        <TextReactNative look={look} tone="accent">
          {`‹ ${parent}`}
        </TextReactNative>
        <TextReactNative look={look} tone="accent">
          Select
        </TextReactNative>
      </HStackReactNative>
      <VStackReactNative look={look} gap="1">
        <TextReactNative look={look} size="6" weight="semibold">
          {folder}
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          {`${files.length} files · ${total} KB`}
        </TextReactNative>
      </VStackReactNative>
      <SectionReactNative look={look} surface="card" pad="1">
        {files.map((entry) => (
          <FileRow
            key={entry.name}
            look={look}
            file={entry}
            selected={entry.name === selected}
            onPress={() => setSelected(entry.name)}
          />
        ))}
      </SectionReactNative>
      <SectionReactNative look={look} surface="card" pad="4" gap="2">
        <TextReactNative look={look} weight="semibold">
          {selected}
        </TextReactNative>
        {details.map((detail) => (
          <Detail
            key={detail.label}
            look={look}
            label={detail.label}
            value={detail.value}
          />
        ))}
        <HStackReactNative look={look} gap="2" align="stretch">
          <StackItemReactNative look={look} grow>
            <ButtonReactNative look={look} tone="primary" label="Open" />
          </StackItemReactNative>
          <StackItemReactNative look={look} grow>
            <ButtonReactNative look={look} label="Download" />
          </StackItemReactNative>
        </HStackReactNative>
      </SectionReactNative>
      <TabBar look={look} active={tab} onSelect={setTab} />
    </VStackReactNative>
  )
}
