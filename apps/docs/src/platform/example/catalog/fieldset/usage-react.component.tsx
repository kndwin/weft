import { FieldReact } from "@weft/components/field-react"
import { FieldsetReact } from "@weft/components/fieldset-react"
import { SwitchReact } from "@weft/components/switch-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const BillingDetails = () => {
  const [locked, setLocked] = useState(false)
  const [company, setCompany] = useState("Acme")
  const [taxId, setTaxId] = useState("")
  return (
    <VStackReact gap="4" style={{ maxWidth: "20rem" }}>
      <SwitchReact
        label="Lock billing"
        checked={locked}
        onCheckedChange={setLocked}
      />
      <FieldsetReact legend="Billing details" disabled={locked}>
        <FieldReact
          label="Company"
          value={company}
          onValueChange={setCompany}
        />
        <FieldReact label="Tax ID" value={taxId} onValueChange={setTaxId} />
      </FieldsetReact>
    </VStackReact>
  )
}
