import { SelectReact } from "@weft/components/select-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const fruits = [
  { value: "apple", label: "Apple", color: "#e5484d" },
  { value: "banana", label: "Banana", color: "#f5d90a" },
  { value: "blueberry", label: "Blueberry", color: "#3e63dd" },
  { value: "durian", label: "Durian", disabled: true }
]

export const FruitPicker = () => {
  const [fruit, setFruit] = useState<string | null>(null)
  return (
    <SelectReact
      label="Fruit"
      placeholder="Pick a fruit"
      items={fruits}
      value={fruit}
      onValueChange={setFruit}
    />
  )
}
