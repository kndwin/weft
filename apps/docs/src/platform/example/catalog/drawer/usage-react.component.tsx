import { ButtonReact } from "@weft/components/button-react"
import { DrawerReact } from "@weft/components/drawer-react"
import { CheckboxReact } from "@weft/components/checkbox-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const FiltersDrawer = () => {
  const [open, setOpen] = useState(false)
  const [inStock, setInStock] = useState(true)
  return (
    <DrawerReact
      side="right"
      open={open}
      onOpenChange={setOpen}
      trigger="Filters"
      title="Filters"
      description="Narrow the list down."
      footer={
        <ButtonReact tone="primary" onClick={() => setOpen(false)}>
          Apply
        </ButtonReact>
      }
    >
      <VStackReact gap="2">
        <CheckboxReact
          label="In stock only"
          checked={inStock}
          onCheckedChange={setInStock}
        />
      </VStackReact>
    </DrawerReact>
  )
}
