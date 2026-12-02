import { ButtonReact } from "@weft/components/button-react"
import { DialogReact } from "@weft/components/dialog-react"
import { FieldReact } from "@weft/components/field-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const EditProfile = () => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Ada Lovelace")
  return (
    <DialogReact
      open={open}
      onOpenChange={setOpen}
      trigger="Edit profile"
      title="Edit profile"
      description="Changes show on your public page."
      footer={
        <ButtonReact tone="primary" onClick={() => setOpen(false)}>
          Save
        </ButtonReact>
      }
    >
      <FieldReact label="Name" value={name} onValueChange={setName} />
    </DialogReact>
  )
}
