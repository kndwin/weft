import { ButtonReactNative } from "@weft/components/button-react-native"
import { CheckboxReactNative } from "@weft/components/checkbox-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import {
  HStackReactNative,
  StackItemReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"

const getEmailError = (email: string) =>
  (!email.includes("@") && "Enter the email you signed up with.") || undefined

export const Login = ({ look }: { readonly look: Look }) => {
  const email = "ada.lovelace"
  const password = "analytical"
  const [remember, setRemember] = useState(true)
  const [submitted, setSubmitted] = useState(true)
  const emailError = (submitted && getEmailError(email)) || undefined
  return (
    <VStackReactNative look={look} gap="6" padY="6">
      <VStackReactNative look={look} gap="1">
        <TextReactNative look={look} size="6" weight="semibold">
          Sign in to Weft
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          Welcome back. Use your work email.
        </TextReactNative>
      </VStackReactNative>
      <VStackReactNative look={look} gap="4">
        <FieldReactNative
          look={look}
          label="Email"
          type="email"
          value={email}
          invalid={emailError !== undefined}
          error={emailError}
          focused
        />
        <FieldReactNative
          look={look}
          label="Password"
          type="password"
          value={password}
        />
        <HStackReactNative look={look} justify="between">
          <CheckboxReactNative
            look={look}
            label="Remember me"
            checked={remember}
            onCheckedChange={setRemember}
          />
          <TextReactNative look={look} size="2" tone="accent">
            Forgot password?
          </TextReactNative>
        </HStackReactNative>
        <ButtonReactNative
          look={look}
          tone="primary"
          label="Sign in"
          onPress={() => setSubmitted(true)}
        />
      </VStackReactNative>
      <HStackReactNative look={look} gap="3">
        <StackItemReactNative look={look} grow>
          <SeparatorReactNative look={look} />
        </StackItemReactNative>
        <TextReactNative look={look} size="1" tone="muted">
          or
        </TextReactNative>
        <StackItemReactNative look={look} grow>
          <SeparatorReactNative look={look} />
        </StackItemReactNative>
      </HStackReactNative>
      <VStackReactNative look={look} gap="3">
        <ButtonReactNative look={look} label="Continue with GitHub" />
        <ButtonReactNative look={look} label="Continue with Google" />
      </VStackReactNative>
      <HStackReactNative look={look} align="stretch" justify="center" gap="1">
        <TextReactNative look={look} size="2" tone="muted">
          No account yet?
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="accent">
          Create one
        </TextReactNative>
      </HStackReactNative>
    </VStackReactNative>
  )
}
