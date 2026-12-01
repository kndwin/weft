import { UiSchema } from "@effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { CheckboxNative } from "@weft/components/checkbox-native"
import { FieldNative } from "@weft/components/field-native"
import { SeparatorNative } from "@weft/components/separator-native"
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
  const divider = h.view
    .style({ flexGrow: 1 })
    .children(SeparatorNative(h, look))
  return h.view
    .style({ flexDirection: "column", gap: 24, paddingTop: 24 })
    .children(
      h.view.style({ flexDirection: "column", gap: 4 }).children(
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
      ),
      h.view.style({ flexDirection: "column", gap: 16 }).children(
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
        h.view
          .style({
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
          })
          .children(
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
          ),
        h.view
          .on("press", () => Msg.Submitted())
          .children(
            ButtonNative(h, look, { tone: "primary", label: "Sign in" })
          )
      ),
      h.view
        .style({ flexDirection: "row", alignItems: "center", gap: 12 })
        .children(
          divider,
          TextNative(h, look, { size: "1", tone: "muted", children: "or" }),
          divider
        ),
      h.view
        .style({ flexDirection: "column", gap: 12 })
        .children(
          ButtonNative(h, look, { label: "Continue with GitHub" }),
          ButtonNative(h, look, { label: "Continue with Google" })
        ),
      h.view
        .style({ flexDirection: "row", justifyContent: "center", gap: 4 })
        .children(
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
        )
    )
})

export default Screen.make({
  init: () => initial,
  update: {
    ToggledRemember: ($) => $.evolve({ remember: (remember) => !remember }),
    Submitted: ($) => $.evolve({ submitted: true })
  },
  view
})
