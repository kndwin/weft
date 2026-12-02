import { AlertDialogReact } from "@weft/components/alert-dialog-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const DeleteProject = () => {
  const [open, setOpen] = useState(false)
  const [deleted, setDeleted] = useState(false)
  return (
    <VStackReact gap="2" align="start">
      <AlertDialogReact
        open={open}
        onOpenChange={setOpen}
        trigger="Delete project"
        title="Delete this project?"
        description="Its pages, history and settings go with it. You can't undo this."
        confirm="Delete"
        cancel="Keep it"
        onConfirm={() => {
          setOpen(false)
          setDeleted(true)
        }}
      />
      <TextReact size="2" tone="muted">
        {(deleted && "Project deleted.") || "Project is still here."}
      </TextReact>
    </VStackReact>
  )
}
