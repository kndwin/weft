import { ButtonReactNative } from "@weft/components/button-react-native"
import { CheckboxReactNative } from "@weft/components/checkbox-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { View } from "react-native"

const getEmailError = (email: string) =>
  (!email.includes("@") && "Enter the email you signed up with.") || undefined

export const Login = ({ look }: { readonly look: Look }) => {
  const email = "ada.lovelace"
  const password = "analytical"
  const [remember, setRemember] = useState(true)
  const [submitted, setSubmitted] = useState(true)
  const emailError = (submitted && getEmailError(email)) || undefined
  return (
    <View style={{ flexDirection: "column", gap: 24, paddingTop: 24 }}>
      <View style={{ flexDirection: "column", gap: 4 }}>
        <TextReactNative look={look} size="6" weight="semibold">
          Sign in to Weft
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="muted">
          Welcome back. Use your work email.
        </TextReactNative>
      </View>
      <View style={{ flexDirection: "column", gap: 16 }}>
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
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <CheckboxReactNative
            look={look}
            label="Remember me"
            checked={remember}
            onCheckedChange={setRemember}
          />
          <TextReactNative look={look} size="2" tone="accent">
            Forgot password?
          </TextReactNative>
        </View>
        <ButtonReactNative
          look={look}
          tone="primary"
          label="Sign in"
          onPress={() => setSubmitted(true)}
        />
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ flexGrow: 1 }}>
          <SeparatorReactNative look={look} />
        </View>
        <TextReactNative look={look} size="1" tone="muted">
          or
        </TextReactNative>
        <View style={{ flexGrow: 1 }}>
          <SeparatorReactNative look={look} />
        </View>
      </View>
      <View style={{ flexDirection: "column", gap: 12 }}>
        <ButtonReactNative look={look} label="Continue with GitHub" />
        <ButtonReactNative look={look} label="Continue with Google" />
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}>
        <TextReactNative look={look} size="2" tone="muted">
          No account yet?
        </TextReactNative>
        <TextReactNative look={look} size="2" tone="accent">
          Create one
        </TextReactNative>
      </View>
    </View>
  )
}
