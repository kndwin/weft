import { MenuReactNative } from "@weft/components/menu-react-native"
import { SortableListReactNative } from "@weft/components/sortable-list-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { Pressable, View } from "react-native"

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

const getTarget = (board: Board) =>
  board.lanes[(getLaneIndex(board) + 1) % board.lanes.length]?.id ?? ""

const getNextCard = (board: Board, lane: Lane) =>
  lane.cards[
    (lane.cards.findIndex((card) => card.id === board.moving) + 1) %
      Math.max(1, lane.cards.length)
  ]?.id ?? board.moving

const getMoved = (board: Board, lane: string) => {
  const card = board.lanes
    .flatMap((entry) => entry.cards)
    .find((entry) => entry.id === board.moving)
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
  board,
  open,
  onOpenChange,
  onMove
}: {
  readonly look: Look
  readonly board: Board
  readonly open: boolean
  readonly onOpenChange: (open: boolean) => void
  readonly onMove: (lane: string) => void
}) => {
  const label =
    board.lanes
      .flatMap((lane) => lane.cards)
      .find((card) => card.id === board.moving)?.label ?? ""
  return (
    <MenuReactNative
      look={look}
      trigger={`Move “${label}”`}
      open={open}
      highlighted={getTarget(board)}
      onOpenChange={onOpenChange}
      onSelect={onMove}
      items={board.lanes
        .map((lane) => ({ value: lane.id, label: lane.title }))
        .filter((_, index) => index !== getLaneIndex(board))}
    />
  )
}

export const Kanban = ({ look }: { readonly look: Look }) => {
  const [lanes, setLanes] = useState(initialLanes)
  const [moving, setMoving] = useState("kanban")
  const [menuOpen, setMenuOpen] = useState(true)
  const board: Board = { lanes, moving }
  const count = lanes.reduce((sum, lane) => sum + lane.cards.length, 0)
  const move = (lane: string) => {
    setMenuOpen(false)
    setLanes(getMoved(board, lane))
  }
  return (
    <View style={{ flexDirection: "column", gap: 20 }}>
      <View style={{ flexDirection: "column", gap: 4 }}>
        <TextReactNative look={look} size="6" weight="semibold">
          Project board
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          {`${count} cards across ${lanes.length} lanes`}
        </TextReactNative>
      </View>
      {lanes.map((lane, index) => (
        <View key={lane.id} style={{ flexDirection: "column", gap: 8 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 4
            }}
          >
            <TextReactNative
              look={look}
              size="1"
              tone="muted"
              weight="semibold"
              caps
            >
              {lane.title}
            </TextReactNative>
            <TextReactNative look={look} size="1" tone="muted">
              {String(lane.cards.length)}
            </TextReactNative>
          </View>
          <Pressable onPress={() => setMoving(getNextCard(board, lane))}>
            <SortableListReactNative
              look={look}
              label={lane.title}
              items={lane.cards}
              moving={moving}
            />
          </Pressable>
          {index === getLaneIndex(board) && (
            <MoveMenu
              look={look}
              board={board}
              open={menuOpen}
              onOpenChange={setMenuOpen}
              onMove={move}
            />
          )}
        </View>
      ))}
    </View>
  )
}
