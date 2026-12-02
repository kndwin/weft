import { ButtonReactNative } from "@weft/components/button-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { Pressable, View } from "react-native"

const tabs = ["Recents", "Browse", "Shared"] as const

type Tab = (typeof tabs)[number]

type File = {
  readonly name: string
  readonly size: number
  readonly modified: string
}

const folder = "components"

const parent = "packages"

const where = "weft/packages/components"

const files: ReadonlyArray<File> = [
  { name: "button.component.ts", size: 2, modified: "Tue" },
  { name: "contract.token.ts", size: 3, modified: "Today, 11:02" },
  { name: "select.component.ts", size: 4, modified: "Mon" }
]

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
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 10
      }}
    >
      <View style={{ flexDirection: "column", gap: 2 }}>
        <TextReactNative look={look} weight="medium">
          {file.name}
        </TextReactNative>
        <TextReactNative look={look} size="1" tone="muted">
          {`${file.size} KB · ${file.modified}`}
        </TextReactNative>
      </View>
      <TextReactNative look={look} tone="muted">
        ›
      </TextReactNative>
    </View>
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
  <View
    style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}
  >
    <TextReactNative look={look} tone="muted">
      {label}
    </TextReactNative>
    <TextReactNative look={look}>{value}</TextReactNative>
  </View>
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
  <View style={{ flexDirection: "column", gap: 8 }}>
    <SeparatorReactNative look={look} />
    <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
      {tabs.map((tab) => (
        <Pressable key={tab} onPress={() => onSelect(tab)}>
          <TabLabel look={look} tab={tab} active={tab === active} />
        </Pressable>
      ))}
    </View>
  </View>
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
    <View style={{ flexDirection: "column", gap: 16 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <TextReactNative look={look} tone="accent">
          {`‹ ${parent}`}
        </TextReactNative>
        <TextReactNative look={look} tone="accent">
          Select
        </TextReactNative>
      </View>
      <View style={{ flexDirection: "column", gap: 2 }}>
        <TextReactNative look={look} size="6" weight="semibold">
          {folder}
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          {`${files.length} files · ${total} KB`}
        </TextReactNative>
      </View>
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
        <View style={{ flexDirection: "row", gap: 8 }}>
          <View style={{ flexGrow: 1 }}>
            <ButtonReactNative look={look} tone="primary" label="Open" />
          </View>
          <View style={{ flexGrow: 1 }}>
            <ButtonReactNative look={look} label="Download" />
          </View>
        </View>
      </SectionReactNative>
      <TabBar look={look} active={tab} onSelect={setTab} />
    </View>
  )
}
