import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { CheckboxReactTui } from "@weft/components/checkbox-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SeparatorReactTui } from "@weft/components/separator-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

const fields = ["email", "password", "remember", "submit"] as const

type Focus = (typeof fields)[number]

const getEmailError = (email: string) =>
  (!email.includes("@") && "Enter the email you signed up with.") || undefined

const getNext = (focus: Focus) =>
  fields[(fields.indexOf(focus) + 1) % fields.length] ?? "email"

export const Login = ({ look }: { readonly look: Look }) => {
  const email = "ada.lovelace"
  const password = "analytical"
  const [remember, setRemember] = useState(true)
  const [focus, setFocus] = useState<Focus>("email")
  const [submitted, setSubmitted] = useState(true)
  const emailError = (submitted && getEmailError(email)) || undefined
  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocus(getNext)
    }
    if (key.name === "space") {
      setRemember((on) => !on)
    }
    if (key.name === "return") {
      setSubmitted(true)
    }
  })
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} align="center" gap="2">
        <StackItemReactTui look={look} size="card">
          <SectionReactTui look={look} surface="card" pad="4" gap="2">
            <VStackReactTui look={look}>
              <TextReactTui look={look} weight="semibold">
                Sign in to Weft
              </TextReactTui>
              <TextReactTui look={look} tone="muted">
                Welcome back. Use your work email.
              </TextReactTui>
            </VStackReactTui>
            <FieldReactTui
              look={look}
              label="Email"
              type="email"
              value={email}
              invalid={emailError !== undefined}
              error={emailError}
              focused={focus === "email"}
            />
            <FieldReactTui
              look={look}
              label="Password"
              type="password"
              value={password}
              focused={focus === "password"}
            />
            <HStackReactTui look={look} align="stretch" justify="between">
              <CheckboxReactTui
                look={look}
                label="Remember me"
                checked={remember}
                focused={focus === "remember"}
              />
              <TextReactTui look={look} tone="accent">
                Forgot password?
              </TextReactTui>
            </HStackReactTui>
            <ButtonReactTui
              look={look}
              tone="primary"
              fill
              label="Sign in"
              focused={focus === "submit"}
            />
            <HStackReactTui look={look} align="center" gap="2">
              <StackItemReactTui look={look} even>
                <SeparatorReactTui look={look} />
              </StackItemReactTui>
              <TextReactTui look={look} tone="muted">
                or
              </TextReactTui>
              <StackItemReactTui look={look} even>
                <SeparatorReactTui look={look} />
              </StackItemReactTui>
            </HStackReactTui>
            <HStackReactTui look={look} align="stretch" gap="4">
              <StackItemReactTui look={look} even>
                <ButtonReactTui look={look} fill label="GitHub" />
              </StackItemReactTui>
              <StackItemReactTui look={look} even>
                <ButtonReactTui look={look} fill label="Google" />
              </StackItemReactTui>
            </HStackReactTui>
            <HStackReactTui look={look} align="stretch" gap="2">
              <TextReactTui look={look} tone="muted">
                No account yet?
              </TextReactTui>
              <TextReactTui look={look} tone="accent">
                Create one
              </TextReactTui>
            </HStackReactTui>
          </SectionReactTui>
        </StackItemReactTui>
        <TextReactTui look={look} tone="muted">
          {"tab next field   space toggle   ⏎ sign in   ctrl+c quit"}
        </TextReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
