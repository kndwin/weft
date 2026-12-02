import { ComboboxReact } from "@weft/components/combobox-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const countries = [
  { value: "fr", label: "France" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "nz", label: "New Zealand" },
  { value: "br", label: "Brazil", disabled: true }
]

export const CountryPicker = () => {
  const [country, setCountry] = useState<string | null>("jp")
  return (
    <VStackReact style={{ maxWidth: "16rem" }}>
      <ComboboxReact
        label="Country"
        placeholder="Search countries"
        empty="No countries found"
        items={countries}
        value={country}
        onValueChange={setCountry}
      />
    </VStackReact>
  )
}
