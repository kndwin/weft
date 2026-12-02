import { NumberFieldReact } from "@weft/components/number-field-react"
import { TextReact } from "@weft/components/text-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const CartLine = () => {
  const [quantity, setQuantity] = useState<number | null>(2)
  const total = (quantity || 0) * 12
  return (
    <VStackReact gap="3" style={{ maxWidth: "12rem" }}>
      <NumberFieldReact
        label="Quantity"
        min={1}
        max={10}
        step={1}
        value={quantity}
        onValueChange={setQuantity}
      />
      <TextReact size="2" tone="muted">
        {`Total: $${total}`}
      </TextReact>
    </VStackReact>
  )
}
