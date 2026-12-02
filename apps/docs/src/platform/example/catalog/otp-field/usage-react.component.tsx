import { ButtonReact } from "@weft/components/button-react"
import { OtpFieldReact } from "@weft/components/otp-field-react"
import { TextReact } from "@weft/components/text-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const VerifyCode = () => {
  const [code, setCode] = useState("")
  return (
    <VStackReact gap="3" align="start">
      <TextReact size="2" tone="muted">
        Enter the 6-digit code we sent to your phone.
      </TextReact>
      <OtpFieldReact
        label="Verification code"
        length={6}
        value={code}
        onValueChange={setCode}
      />
      <ButtonReact tone="primary" disabled={code.length < 6}>
        Verify
      </ButtonReact>
    </VStackReact>
  )
}
