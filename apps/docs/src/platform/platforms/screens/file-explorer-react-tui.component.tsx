import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

type Entry = {
  readonly name: string
  readonly size: number
  readonly folder: boolean
  readonly modified: string
}

type Column = {
  readonly name: string
  readonly width: number
  readonly grow: number
  readonly entries: ReadonlyArray<Entry>
}

type Status = "idle" | "opened" | "downloaded"

type State = "idle" | "open" | "selected"

const folder = (name: string): Entry => ({
  name,
  size: 0,
  folder: true,
  modified: ""
})

const columns: ReadonlyArray<Column> = [
  {
    name: "weft",
    width: 20,
    grow: 0,
    entries: [
      folder("apps"),
      folder("packages"),
      { name: "README.md", size: 9, folder: false, modified: "Mon" },
      { name: "logo.svg", size: 1, folder: false, modified: "Mon" }
    ]
  },
  {
    name: "packages",
    width: 24,
    grow: 0,
    entries: [
      folder("components"),
      folder("design-system"),
      folder("engine-html-css")
    ]
  },
  {
    name: "components",
    width: 30,
    grow: 1,
    entries: [
      { name: "button.component.ts", size: 2, folder: false, modified: "Tue" },
      {
        name: "contract.token.ts",
        size: 3,
        folder: false,
        modified: "Today, 11:02"
      }
    ]
  }
]

const path = ["packages", "components"]

const hints = ["↑↓ move", "⏎ open", "d download", "ctrl+c quit"]

const files = columns.at(-1)?.entries ?? []

const trail = columns.map((column) => column.name)

const getSize = (entry: Entry) => (!entry.folder && `${entry.size} KB`) || ""

const getGlyph = (entry: Entry) => (entry.folder && "▸") || " "

const getState = (selected: string, column: number, entry: Entry): State => {
  if (column === columns.length - 1) {
    return (entry.name === selected && "selected") || "idle"
  }
  return (entry.name === path[column] && "open") || "idle"
}

const getSummary = (status: Status, selected: string) => {
  if (status === "opened") {
    return `opened ${selected}`
  }
  if (status === "downloaded") {
    return `downloaded ${selected}`
  }
  return `${files.length} items · ${files.reduce((sum, entry) => sum + entry.size, 0)} KB`
}

const getMoved = (selected: string, delta: number) => {
  const index = files.findIndex((entry) => entry.name === selected)
  const next = files[Math.min(files.length - 1, Math.max(0, index + delta))]
  return next?.name ?? selected
}

const Name = ({
  look,
  entry,
  state
}: {
  readonly look: Look
  readonly entry: Entry
  readonly state: State
}) => {
  if (state === "selected") {
    return (
      <TextReactTui look={look} tone="accent" weight="semibold">
        {`${getGlyph(entry)} ${entry.name}`}
      </TextReactTui>
    )
  }
  return (
    <TextReactTui
      look={look}
    >{`${getGlyph(entry)} ${entry.name}`}</TextReactTui>
  )
}

const Row = ({
  look,
  entry,
  state
}: {
  readonly look: Look
  readonly entry: Entry
  readonly state: State
}) => {
  const line = (
    <box
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 1,
        paddingX: 1
      }}
    >
      <Name look={look} entry={entry} state={state} />
      <TextReactTui look={look} tone="muted">
        {getSize(entry)}
      </TextReactTui>
    </box>
  )
  if (state === "idle") {
    return line
  }
  return (
    <SectionReactTui look={look} surface="muted">
      {line}
    </SectionReactTui>
  )
}

const Pane = ({
  look,
  selected,
  column,
  index
}: {
  readonly look: Look
  readonly selected: string
  readonly column: Column
  readonly index: number
}) => (
  <box
    style={{
      flexDirection: "column",
      flexBasis: column.width,
      flexGrow: column.grow,
      flexShrink: 0
    }}
  >
    <SectionReactTui look={look} surface="card">
      <box style={{ paddingX: 1 }}>
        <TextReactTui look={look} tone="muted" weight="semibold">
          {column.name}
        </TextReactTui>
      </box>
      <box style={{ flexDirection: "column", minHeight: 4 }}>
        {column.entries.map((entry) => (
          <Row
            key={entry.name}
            look={look}
            entry={entry}
            state={getState(selected, index, entry)}
          />
        ))}
      </box>
    </SectionReactTui>
  </box>
)

const Detail = ({
  look,
  label,
  value
}: {
  readonly look: Look
  readonly label: string
  readonly value: string
}) => (
  <box style={{ flexDirection: "row" }}>
    <box style={{ width: 10 }}>
      <TextReactTui look={look} tone="muted">
        {label}
      </TextReactTui>
    </box>
    <TextReactTui look={look}>{value}</TextReactTui>
  </box>
)

export const FileExplorer = ({ look }: { readonly look: Look }) => {
  const [selected, setSelected] = useState("contract.token.ts")
  const [status, setStatus] = useState<Status>("idle")
  const file = files.find((entry) => entry.name === selected)
  const details = [
    { label: "Kind", value: "TypeScript" },
    { label: "Size", value: `${file?.size ?? 0} KB` },
    { label: "Modified", value: file?.modified ?? "" },
    { label: "Where", value: trail.join("/") }
  ]
  useKeyboard((key) => {
    if (key.name === "up") {
      setSelected((current) => getMoved(current, -1))
      setStatus("idle")
    }
    if (key.name === "down") {
      setSelected((current) => getMoved(current, 1))
      setStatus("idle")
    }
    if (key.name === "return") {
      setStatus("opened")
    }
    if (key.name === "d") {
      setStatus("downloaded")
    }
  })
  return (
    <box style={{ flexDirection: "column", gap: 1, width: "100%" }}>
      <box style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <box style={{ flexDirection: "row", gap: 1 }}>
          <TextReactTui look={look} tone="muted">
            {`${trail.slice(0, -1).join(" › ")} ›`}
          </TextReactTui>
          <TextReactTui look={look} weight="semibold">
            {trail.at(-1) ?? ""}
          </TextReactTui>
        </box>
        <TextReactTui look={look} tone="muted">
          {getSummary(status, selected)}
        </TextReactTui>
      </box>
      <box style={{ flexDirection: "row", gap: 1 }}>
        {columns.map((column, index) => (
          <Pane
            key={column.name}
            look={look}
            selected={selected}
            column={column}
            index={index}
          />
        ))}
      </box>
      <SectionReactTui look={look} surface="card" pad="3" gap="1">
        <box
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <TextReactTui look={look} weight="semibold">
            {selected}
          </TextReactTui>
          <box style={{ flexDirection: "row", gap: 2 }}>
            <ButtonReactTui look={look} tone="primary" label="Open" />
            <ButtonReactTui look={look} label="Download" />
          </box>
        </box>
        <box style={{ flexDirection: "row", gap: 4 }}>
          <box style={{ flexDirection: "column" }}>
            {details.slice(0, 2).map((detail) => (
              <Detail
                key={detail.label}
                look={look}
                label={detail.label}
                value={detail.value}
              />
            ))}
          </box>
          <box style={{ flexDirection: "column" }}>
            {details.slice(2).map((detail) => (
              <Detail
                key={detail.label}
                look={look}
                label={detail.label}
                value={detail.value}
              />
            ))}
          </box>
        </box>
      </SectionReactTui>
      <TextReactTui look={look} tone="muted">
        {hints.join("   ")}
      </TextReactTui>
    </box>
  )
}
