import { SortableListReact } from "@weft/components/sortable-list-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const initialTasks = [
  { id: "design", label: "Design the token contract" },
  { id: "theme", label: "Write the theme" },
  { id: "docs", label: "Document every component" },
  { id: "ship", label: "Ship it" }
]

export const TaskQueue = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const move = (from: number, to: number) => {
    const next = [...tasks]
    next.splice(to, 0, ...next.splice(from, 1))
    setTasks(next)
  }
  return <SortableListReact label="Tasks" items={tasks} onReorder={move} />
}
