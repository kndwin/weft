import { UiSchema } from "effect/ui"
import { component } from "@just-be/effect-rune"
import { ButtonRune } from "@weft/components/button-rune"
import {
  HStackRune,
  StackItemRune,
  VStackRune
} from "@weft/components/stack-rune"
import { TextRune } from "@weft/components/text-rune"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const Msg = UiSchema.TaggedEnum({
  EmailChanged: { value: Schema.String },
  PasswordChanged: { value: Schema.String },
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

const Screen = component({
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
  const divider = StackItemRune(h, look, {
    grow: true,
    children: [h.box.style({ h: 1, w: "full", fill: "border" })]
  })
  return h.col
    .style({ w: "full", h: "full", align: "center", justify: "center" })
    .children(
      h.col.style({ w: 360 }).children(
        VStackRune(h, look, {
          gap: "6",
          children: [
            VStackRune(h, look, {
              gap: "1",
              children: [
                TextRune(h, look, {
                  size: "6",
                  weight: "semibold",
                  children: "Sign in to Weft"
                }),
                TextRune(h, look, {
                  size: "2",
                  tone: "muted",
                  children: "Welcome back. Use your work email."
                })
              ]
            }),
            VStackRune(h, look, {
              gap: "4",
              children: [
                h.kit.textField
                  .prop("label", "Email")
                  .prop("value", model.email)
                  .prop("error", emailError)
                  .on("change", (value) => Msg.EmailChanged({ value })),
                h.kit.textField
                  .prop("label", "Password")
                  .prop("value", model.password)
                  .prop("secure", true)
                  .on("change", (value) => Msg.PasswordChanged({ value })),
                HStackRune(h, look, {
                  justify: "between",
                  children: [
                    h.kit.checkbox
                      .prop("label", "Remember me")
                      .prop("checked", model.remember)
                      .on("change", () => Msg.ToggledRemember()),
                    TextRune(h, look, {
                      size: "2",
                      tone: "accent",
                      children: "Forgot password?"
                    })
                  ]
                }),
                ButtonRune(h, look, {
                  tone: "primary",
                  label: "Sign in",
                  onPress: Msg.Submitted()
                })
              ]
            }),
            HStackRune(h, look, {
              gap: "3",
              children: [
                divider,
                TextRune(h, look, { size: "1", tone: "muted", children: "or" }),
                divider
              ]
            }),
            VStackRune(h, look, {
              gap: "3",
              children: [
                ButtonRune(h, look, {
                  tone: "neutral",
                  label: "Continue with GitHub"
                }),
                ButtonRune(h, look, {
                  tone: "neutral",
                  label: "Continue with Google"
                })
              ]
            }),
            HStackRune(h, look, {
              justify: "center",
              gap: "1",
              children: [
                TextRune(h, look, {
                  size: "2",
                  tone: "muted",
                  children: "No account yet?"
                }),
                TextRune(h, look, {
                  size: "2",
                  tone: "accent",
                  children: "Create one"
                })
              ]
            })
          ]
        })
      )
    )
})

export default Screen.make({
  init: () => initial,
  update: {
    EmailChanged: ($, { value }) => $.evolve({ email: () => value }),
    PasswordChanged: ($, { value }) => $.evolve({ password: () => value }),
    ToggledRemember: ($) => $.evolve({ remember: (remember) => !remember }),
    Submitted: ($) => $.evolve({ submitted: true })
  },
  view
})
