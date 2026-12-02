import { ButtonReact } from "@weft/components/button-react"
import { FieldReact } from "@weft/components/field-react"
import { FormReact } from "@weft/components/form-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const SignupForm = () => {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const invalid = submitted && !email.includes("@")
  return (
    <FormReact
      label="Sign up"
      style={{ maxWidth: "20rem" }}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <FieldReact
        label="Email"
        type="email"
        placeholder="ada@example.com"
        value={email}
        invalid={invalid}
        error="Enter a valid email."
        onValueChange={setEmail}
      />
      <ButtonReact type="submit" tone="primary">
        Create account
      </ButtonReact>
    </FormReact>
  )
}
