import { CheckboxGroupReact } from "@weft/components/checkbox-group-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const permissions = [
  { value: "read", label: "Read" },
  { value: "write", label: "Write" },
  { value: "admin", label: "Admin" }
]

export const PermissionsPicker = () => {
  const [granted, setGranted] = useState<string[]>(["read"])
  return (
    <CheckboxGroupReact
      label="Permissions"
      parentLabel="All permissions"
      items={permissions}
      value={granted}
      onValueChange={setGranted}
    />
  )
}
