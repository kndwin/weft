import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

type Status = "idle" | "opened" | "downloaded"

type State = "idle" | "open" | "selected"

const folder = (name: string) => ({
  name,
  size: 0,
  folder: true,
  modified: ""
})

const columns = [
  {
    name: "weft",
    fit: "content" as const,
    entries: [
      folder("apps"),
      folder("packages"),
      { name: "README.md", size: 9, folder: false, modified: "Mon" },
      { name: "logo.svg", size: 1, folder: false, modified: "Mon" }
    ]
  },
  {
    name: "packages",
    fit: "sidebar" as const,
    entries: [
      folder("components"),
      folder("design-system"),
      folder("engine-html-css")
    ]
  },
  {
    name: "components",
    fit: "rest" as const,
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

type Column = (typeof columns)[number]

type Entry = Column["entries"][number]

const path = ["packages", "components"]

const hints = ["↑↓ move", "⏎ open", "d download", "ctrl+c quit"]

const paneRows = 4

const labelWidth = 10

const paneSizes = {
  content: { fixed: true },
  sidebar: { size: "sidebar" },
  rest: { grow: true }
} as const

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
    <HStackReactTui
      look={look}
      gap="2"
      align="stretch"
      justify="between"
      padX="2"
    >
      <Name look={look} entry={entry} state={state} />
      <TextReactTui look={look} tone="muted">
        {getSize(entry)}
      </TextReactTui>
    </HStackReactTui>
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
  <StackItemReactTui look={look} {...paneSizes[column.fit]}>
    <SectionReactTui look={look} surface="card">
      <VStackReactTui look={look} padX="2">
        <TextReactTui look={look} tone="muted" weight="semibold">
          {column.name}
        </TextReactTui>
      </VStackReactTui>
      <VStackReactTui look={look}>
        {column.entries.map((entry) => (
          <Row
            key={entry.name}
            look={look}
            entry={entry}
            state={getState(selected, index, entry)}
          />
        ))}
        {Array.from(
          { length: Math.max(0, paneRows - column.entries.length) },
          (_, row) => (
            <TextReactTui key={row} look={look}>
              {" "}
            </TextReactTui>
          )
        )}
      </VStackReactTui>
    </SectionReactTui>
  </StackItemReactTui>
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
  <HStackReactTui look={look} align="stretch">
    <TextReactTui look={look} tone="muted">
      {label.padEnd(labelWidth)}
    </TextReactTui>
    <TextReactTui look={look}>{value}</TextReactTui>
  </HStackReactTui>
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
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <HStackReactTui look={look} align="stretch" justify="between">
          <HStackReactTui look={look} gap="2" align="stretch">
            <TextReactTui look={look} tone="muted">
              {`${trail.slice(0, -1).join(" › ")} ›`}
            </TextReactTui>
            <TextReactTui look={look} weight="semibold">
              {trail.at(-1) ?? ""}
            </TextReactTui>
          </HStackReactTui>
          <TextReactTui look={look} tone="muted">
            {getSummary(status, selected)}
          </TextReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} gap="2" align="stretch">
          {columns.map((column, index) => (
            <Pane
              key={column.name}
              look={look}
              selected={selected}
              column={column}
              index={index}
            />
          ))}
        </HStackReactTui>
        <SectionReactTui look={look} surface="card" pad="3" gap="1">
          <HStackReactTui look={look} justify="between">
            <TextReactTui look={look} weight="semibold">
              {selected}
            </TextReactTui>
            <HStackReactTui look={look} gap="4" align="stretch">
              <ButtonReactTui look={look} tone="primary" label="Open" />
              <ButtonReactTui look={look} label="Download" />
            </HStackReactTui>
          </HStackReactTui>
          <HStackReactTui look={look} gap="12" align="stretch">
            <VStackReactTui look={look}>
              {details.slice(0, 2).map((detail) => (
                <Detail
                  key={detail.label}
                  look={look}
                  label={detail.label}
                  value={detail.value}
                />
              ))}
            </VStackReactTui>
            <VStackReactTui look={look}>
              {details.slice(2).map((detail) => (
                <Detail
                  key={detail.label}
                  look={look}
                  label={detail.label}
                  value={detail.value}
                />
              ))}
            </VStackReactTui>
          </HStackReactTui>
        </SectionReactTui>
        <TextReactTui look={look} tone="muted">
          {hints.join("   ")}
        </TextReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
