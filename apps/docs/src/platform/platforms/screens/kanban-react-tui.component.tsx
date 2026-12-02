import { useKeyboard } from "@opentui/react"
import { MenuPopupReactTui } from "@weft/components/menu-react-tui"
import { SortableListReactTui } from "@weft/components/sortable-list-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

type Card = { readonly id: string; readonly label: string }

type Lane = {
  readonly id: string
  readonly title: string
  readonly cards: ReadonlyArray<Card>
}

type Board = {
  readonly lanes: ReadonlyArray<Lane>
  readonly moving: string
}

const initialLanes: ReadonlyArray<Lane> = [
  {
    id: "todo",
    title: "To do",
    cards: [
      { id: "tokens", label: "Audit the tokens" },
      { id: "dark", label: "Chart dark mode" },
      { id: "docs", label: "Theming guide" }
    ]
  },
  {
    id: "doing",
    title: "In progress",
    cards: [
      { id: "kanban", label: "Kanban template" },
      { id: "inbox", label: "Inbox template" }
    ]
  },
  {
    id: "done",
    title: "Done",
    cards: [{ id: "rename", label: "Rename to Weft" }]
  }
]

const getLaneIndex = (board: Board) =>
  Math.max(
    0,
    board.lanes.findIndex((lane) =>
      lane.cards.some((card) => card.id === board.moving)
    )
  )

const getCards = (board: Board) => board.lanes[getLaneIndex(board)]?.cards ?? []

const getCardIndex = (board: Board) =>
  getCards(board).findIndex((card) => card.id === board.moving)

const getTarget = (board: Board) =>
  board.lanes[(getLaneIndex(board) + 1) % board.lanes.length]?.id ?? ""

const getNeighbour = (board: Board, delta: number) =>
  board.lanes[
    Math.min(board.lanes.length - 1, Math.max(0, getLaneIndex(board) + delta))
  ]

const getCardAt = (board: Board, delta: number) => {
  const cards = getCards(board)
  return (
    cards[Math.min(cards.length - 1, Math.max(0, getCardIndex(board) + delta))]
      ?.id ?? board.moving
  )
}

const getMoved = (board: Board, lane: string) => {
  const card = getCards(board).find((entry) => entry.id === board.moving)
  if (card === undefined) {
    return board.lanes
  }
  return board.lanes.map((entry) => {
    const cards = entry.cards.filter((other) => other.id !== card.id)
    if (entry.id === lane) {
      return { ...entry, cards: [...cards, card] }
    }
    return { ...entry, cards }
  })
}

const MoveMenu = ({
  look,
  board
}: {
  readonly look: Look
  readonly board: Board
}) => (
  <box style={{ flexDirection: "column", paddingX: 1 }}>
    <TextReactTui look={look} tone="muted">
      Move to…
    </TextReactTui>
    <MenuPopupReactTui
      look={look}
      highlighted={getTarget(board)}
      items={board.lanes
        .map((lane, index) => ({
          value: lane.id,
          label: lane.title,
          shortcut: String(index + 1)
        }))
        .filter((_, index) => index !== getLaneIndex(board))}
    />
  </box>
)

const LaneColumn = ({
  look,
  board,
  lane,
  lifted,
  index
}: {
  readonly look: Look
  readonly board: Board
  readonly lane: Lane
  readonly lifted: boolean
  readonly index: number
}) => (
  <box style={{ flexDirection: "column", gap: 1, flexGrow: 1, flexBasis: 0 }}>
    <box
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingX: 1
      }}
    >
      <TextReactTui look={look} weight="semibold" caps>
        {lane.title}
      </TextReactTui>
      <TextReactTui look={look} tone="muted">
        {String(lane.cards.length)}
      </TextReactTui>
    </box>
    <SortableListReactTui
      look={look}
      label={lane.title}
      items={lane.cards}
      moving={board.moving}
    />
    {lifted && index === getLaneIndex(board) && (
      <MoveMenu look={look} board={board} />
    )}
  </box>
)

export const Kanban = ({ look }: { readonly look: Look }) => {
  const [lanes, setLanes] = useState(initialLanes)
  const [moving, setMoving] = useState("kanban")
  const [lifted, setLifted] = useState(true)
  const board: Board = { lanes, moving }
  const count = lanes.reduce((sum, lane) => sum + lane.cards.length, 0)
  const label = getCards(board).find((card) => card.id === moving)?.label ?? ""
  const status = (lifted && `moving: ${label}`) || `selected: ${label}`
  const stepLane = (delta: number) => {
    const lane = getNeighbour(board, delta)
    if (lifted) {
      setLanes(getMoved(board, lane?.id ?? ""))
      return
    }
    setMoving(lane?.cards[0]?.id ?? moving)
  }
  useKeyboard((key) => {
    if (key.name === "up") {
      setMoving(getCardAt(board, -1))
    }
    if (key.name === "down") {
      setMoving(getCardAt(board, 1))
    }
    if (key.name === "left") {
      stepLane(-1)
    }
    if (key.name === "right") {
      stepLane(1)
    }
    if (key.name === "space") {
      setLifted((on) => !on)
    }
    if (key.name === "m") {
      setLanes(getMoved(board, getTarget(board)))
    }
    lanes.forEach((lane, index) => {
      if (key.name === String(index + 1)) {
        setLanes(getMoved(board, lane.id))
      }
    })
  })
  return (
    <box style={{ flexDirection: "column", gap: 1, width: "100%" }}>
      <box style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TextReactTui look={look} weight="semibold">
          Project board
        </TextReactTui>
        <TextReactTui look={look} tone="muted">
          {`${count} cards · ${lanes.length} lanes`}
        </TextReactTui>
      </box>
      <box style={{ flexDirection: "row", gap: 1, alignItems: "flex-start" }}>
        {lanes.map((lane, index) => (
          <LaneColumn
            key={lane.id}
            look={look}
            board={board}
            lane={lane}
            lifted={lifted}
            index={index}
          />
        ))}
      </box>
      <box style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TextReactTui look={look} tone="muted">
          {"←→ lane  ↑↓ card  space lift  m move  ctrl+c quit"}
        </TextReactTui>
        <TextReactTui look={look} tone="accent">
          {status}
        </TextReactTui>
      </box>
    </box>
  )
}
