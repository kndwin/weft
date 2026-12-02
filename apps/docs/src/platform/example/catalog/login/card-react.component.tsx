import { ButtonReact } from "@weft/components/button-react"
import { CheckboxReact } from "@weft/components/checkbox-react"
import { FieldReact } from "@weft/components/field-react"
import { FormReact } from "@weft/components/form-react"
import { SectionReact } from "@weft/components/section-react"
import { SeparatorReact } from "@weft/components/separator-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Sign-in card"
export const order = 1

const getEmailError = (email: string) =>
  (!email.includes("@") && "Enter the email you signed up with.") || undefined

const getPasswordError = (password: string) =>
  (password.length < 8 && "Passwords are at least 8 characters.") || undefined

export const LoginCard = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(true)
  const [submitted, setSubmitted] = useState(false)
  const emailError = (submitted && getEmailError(email)) || undefined
  const passwordError = (submitted && getPasswordError(password)) || undefined
  const signedIn = submitted && !emailError && !passwordError
  return (
    <SectionReact
      as="div"
      surface="card"
      pad="6"
      gap="6"
      style={{ width: "100%", maxWidth: "20rem" }}
    >
      <VStackReact gap="1">
        <TextReact as="h2" size="5" weight="semibold">
          Sign in to Weft
        </TextReact>
        <TextReact as="p" size="2" tone="muted">
          Welcome back. Use your work email.
        </TextReact>
      </VStackReact>
      <FormReact
        label="Sign in"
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
          invalid={emailError !== undefined}
          error={emailError}
          onValueChange={setEmail}
        />
        <FieldReact
          label="Password"
          type="password"
          value={password}
          invalid={passwordError !== undefined}
          error={passwordError}
          onValueChange={setPassword}
        />
        <HStackReact justify="between" align="center" gap="2" wrap>
          <CheckboxReact
            label="Remember me"
            checked={remember}
            onCheckedChange={setRemember}
          />
          <TextReact as="a" href="#forgot" size="2" tone="accent">
            Forgot password?
          </TextReact>
        </HStackReact>
        <ButtonReact type="submit" tone="primary" fill>
          {(signedIn && "Signed in ✓") || "Sign in"}
        </ButtonReact>
      </FormReact>
      <HStackReact gap="3" align="center">
        <StackItemReact grow>
          <SeparatorReact />
        </StackItemReact>
        <TextReact size="1" tone="muted">
          or
        </TextReact>
        <StackItemReact grow>
          <SeparatorReact />
        </StackItemReact>
      </HStackReact>
      <VStackReact gap="2">
        <ButtonReact fill>Continue with GitHub</ButtonReact>
        <ButtonReact fill>Continue with Google</ButtonReact>
      </VStackReact>
      <TextReact as="p" size="2" tone="muted">
        No account yet?{" "}
        <TextReact as="a" href="#sign-up" size="2" tone="accent">
          Create one
        </TextReact>
      </TextReact>
    </SectionReact>
  )
}
