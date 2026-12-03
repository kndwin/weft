import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { CheckboxNative } from "@weft/components/checkbox-native"
import { FieldNative } from "@weft/components/field-native"
import { SeparatorNative } from "@weft/components/separator-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  ToggledRemember: {},
  Submitted: {}
})

const Model = Schema.Struct({
  email: Schema.String,
  password: Schema.String,
  remember: Schema.Boolean,
  submitted: Schema.Boolean
})

const getEmailError = (email: string) =>
  Match.value(email.includes("@")).pipe(
    Match.when(true, () => undefined),
    Match.orElse(() => "Enter the email you signed up with.")
  )

const Screen = Native.component({
  name: "LoginScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  email: "ada.lovelace",
  password: "analytical",
  remember: true,
  submitted: true
}

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const emailError = Match.value(model.submitted).pipe(
    Match.when(true, () => getEmailError(model.email)),
    Match.orElse(() => undefined)
  )
  const divider = StackItemNative(h, look, {
    grow: true,
    children: [SeparatorNative(h, look)]
  })
  return VStackNative(h, look, {
    gap: "6",
    padY: "6",
    children: [
      VStackNative(h, look, {
        gap: "1",
        children: [
          TextNative(h, look, {
            size: "6",
            weight: "semibold",
            children: "Sign in to Weft"
          }),
          TextNative(h, look, {
            size: "2",
            tone: "muted",
            children: "Welcome back. Use your work email."
          })
        ]
      }),
      VStackNative(h, look, {
        gap: "4",
        children: [
          FieldNative(h, look, {
            label: "Email",
            type: "email",
            value: model.email,
            invalid: emailError !== undefined,
            error: emailError,
            focused: true
          }),
          FieldNative(h, look, {
            label: "Password",
            type: "password",
            value: model.password
          }),
          HStackNative(h, look, {
            justify: "between",
            children: [
              h.view
                .on("press", () => Msg.ToggledRemember())
                .children(
                  CheckboxNative(h, look, {
                    label: "Remember me",
                    checked: model.remember
                  })
                ),
              TextNative(h, look, {
                size: "2",
                tone: "accent",
                children: "Forgot password?"
              })
            ]
          }),
          h.view
            .on("press", () => Msg.Submitted())
            .children(
              ButtonNative(h, look, { tone: "primary", label: "Sign in" })
            )
        ]
      }),
      HStackNative(h, look, {
        gap: "3",
        children: [
          divider,
          TextNative(h, look, { size: "1", tone: "muted", children: "or" }),
          divider
        ]
      }),
      VStackNative(h, look, {
        gap: "3",
        children: [
          ButtonNative(h, look, { label: "Continue with GitHub" }),
          ButtonNative(h, look, { label: "Continue with Google" })
        ]
      }),
      HStackNative(h, look, {
        align: "stretch",
        justify: "center",
        gap: "1",
        children: [
          TextNative(h, look, {
            size: "2",
            tone: "muted",
            children: "No account yet?"
          }),
          TextNative(h, look, {
            size: "2",
            tone: "accent",
            children: "Create one"
          })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    ToggledRemember: ($) => $.evolve({ remember: (remember) => !remember }),
    Submitted: ($) => $.evolve({ submitted: true })
  },
  view
})
