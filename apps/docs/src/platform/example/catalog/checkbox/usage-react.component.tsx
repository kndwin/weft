import { CheckboxReact } from "@weft/components/checkbox-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const NotificationPrefs = () => {
  const [newsletter, setNewsletter] = useState(true)
  const [digest, setDigest] = useState(false)
  return (
    <VStackReact gap="2">
      <CheckboxReact
        label="Product newsletter"
        checked={newsletter}
        onCheckedChange={setNewsletter}
      />
      <CheckboxReact
        label="Weekly digest"
        checked={digest}
        onCheckedChange={setDigest}
      />
      <CheckboxReact label="Some teams selected" indeterminate />
      <CheckboxReact label="Security alerts (required)" checked disabled />
    </VStackReact>
  )
}
