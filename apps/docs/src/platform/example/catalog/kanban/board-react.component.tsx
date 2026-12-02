import { GridReact } from "@weft/components/grid-react"
import { MenuReact } from "@weft/components/menu-react"
import { SectionReact } from "@weft/components/section-react"
import { SortableListReact } from "@weft/components/sortable-list-react"
import { HStackReact, VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Project board"
export const order = 1

type Lane = "todo" | "doing" | "done"

type Card = { id: string; label: string }

type Board = Record<Lane, ReadonlyArray<Card>>

const lanes: ReadonlyArray<{ id: Lane; title: string }> = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" }
]

const initialBoard: Board = {
  todo: [
    { id: "tokens", label: "Audit the token contract" },
    { id: "dark", label: "Dark mode for charts" },
    { id: "docs", label: "Write the theming guide" }
  ],
  doing: [
    { id: "kanban", label: "Kanban template" },
    { id: "inbox", label: "Inbox template" }
  ],
  done: [{ id: "rename", label: "Rename to Weft" }]
}

const moveWithin = (cards: ReadonlyArray<Card>, from: number, to: number) => {
  const next = [...cards]
  const [card] = next.splice(from, 1)
  if (card === undefined) {
    return cards
  }
  next.splice(to, 0, card)
  return next
}

export const KanbanBoard = () => {
  const [board, setBoard] = useState(initialBoard)
  const [menu, setMenu] = useState<string | null>(null)
  const reorder = (lane: Lane, from: number, to: number) =>
    setBoard({ ...board, [lane]: moveWithin(board[lane], from, to) })
  const move = (id: string, to: string) => {
    const target = lanes.find((lane) => lane.id === to)
    const card = lanes
      .flatMap((lane) => board[lane.id])
      .find((c) => c.id === id)
    if (target === undefined || card === undefined) {
      return
    }
    const without: Board = {
      todo: board.todo.filter((c) => c.id !== id),
      doing: board.doing.filter((c) => c.id !== id),
      done: board.done.filter((c) => c.id !== id)
    }
    setBoard({ ...without, [target.id]: [...without[target.id], card] })
    setMenu(null)
  }
  return (
    <GridReact
      columns="3"
      gap="3"
      stack
      style={{ width: "100%", alignItems: "start" }}
    >
      {lanes.map((lane) => (
        <SectionReact key={lane.id} surface="muted" pad="3" gap="3">
          <HStackReact justify="between" align="center" gap="2">
            <TextReact as="h3" size="2" weight="semibold">
              {lane.title}
            </TextReact>
            <TextReact size="1" tone="muted">
              {board[lane.id].length}
            </TextReact>
          </HStackReact>
          {board[lane.id].length === 0 && (
            <VStackReact gap="1">
              <TextReact as="p" size="2" tone="muted">
                Nothing here. Move a card in with its menu.
              </TextReact>
            </VStackReact>
          )}
          {board[lane.id].length > 0 && (
            <SortableListReact
              label={lane.title}
              items={board[lane.id]}
              stacked
              onReorder={(from, to) => reorder(lane.id, from, to)}
              renderTrailing={(card) => (
                <MenuReact
                  trigger="Move"
                  size="1"
                  open={menu === card.id}
                  onOpenChange={(open) => setMenu((open && card.id) || null)}
                  onPick={(value) => move(card.id, value)}
                  items={lanes
                    .filter((other) => other.id !== lane.id)
                    .map((other) => ({ value: other.id, label: other.title }))}
                />
              )}
            />
          )}
        </SectionReact>
      ))}
    </GridReact>
  )
}
