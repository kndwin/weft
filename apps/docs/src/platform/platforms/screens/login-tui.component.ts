import { UiSchema } from "@effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { ButtonTui } from "@weft/components/button-tui"
import { CheckboxTui } from "@weft/components/checkbox-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { TextTui } from "@weft/components/text-tui"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const fields = ["email", "password", "remember", "submit"] as const

const Msg = UiSchema.TaggedEnum({
  FocusedNext: {},
  ToggledRemember: {},
  Submitted: {}
})

const getEmailError = (email: string) =>
  Match.value(email.includes("@")).pipe(
    Match.when(true, () => undefined),
    Match.orElse(() => "Enter the email you signed up with.")
  )

const Model = Schema.Struct({
  email: Schema.String,
  password: Schema.String,
  remember: Schema.Boolean,
  focus: Schema.Literals(fields),
  submitted: Schema.Boolean
})

const Screen = OpenTui.component({
  name: "LoginScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  email: "ada.lovelace",
  password: "analytical",
  remember: true,
  focus: "email",
  submitted: true
}

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const emailError = Match.value(model.submitted).pipe(
    Match.when(true, () => getEmailError(model.email)),
    Match.orElse(() => undefined)
  )
  return h.box
    .style({
      flexDirection: "column",
      alignItems: "center",
      gap: 1,
      width: "100%"
    })
    .children(
      h.box.style({ flexDirection: "column", width: 40 }).children(
        SectionTui(h, look, {
          surface: "card",
          pad: "4",
          gap: "2",
          children: [
            h.box.style({ flexDirection: "column" }).children(
              TextTui(h, look, {
                weight: "semibold",
                children: "Sign in to Weft"
              }),
              TextTui(h, look, {
                tone: "muted",
                children: "Welcome back. Use your work email."
              })
            ),
            FieldTui(h, look, {
              label: "Email",
              type: "email",
              value: model.email,
              invalid: emailError !== undefined,
              error: emailError,
              focused: model.focus === "email"
            }),
            FieldTui(h, look, {
              label: "Password",
              type: "password",
              value: model.password,
              focused: model.focus === "password"
            }),
            h.box
              .style({ flexDirection: "row", justifyContent: "space-between" })
              .children(
                CheckboxTui(h, look, {
                  label: "Remember me",
                  checked: model.remember,
                  focused: model.focus === "remember"
                }),
                TextTui(h, look, {
                  tone: "accent",
                  children: "Forgot password?"
                })
              ),
            ButtonTui(h, look, {
              tone: "primary",
              fill: true,
              label: "Sign in",
              focused: model.focus === "submit"
            }),
            TextTui(h, look, {
              tone: "muted",
              children: `${"─".repeat(15)} or ${"─".repeat(15)}`
            }),
            h.box
              .style({ flexDirection: "row", gap: 2 })
              .children(
                h.box
                  .style({ flexGrow: 1, flexBasis: 0 })
                  .children(
                    ButtonTui(h, look, { fill: true, label: "GitHub" })
                  ),
                h.box
                  .style({ flexGrow: 1, flexBasis: 0 })
                  .children(ButtonTui(h, look, { fill: true, label: "Google" }))
              ),
            h.box.style({ flexDirection: "row", gap: 1 }).children(
              TextTui(h, look, {
                tone: "muted",
                children: "No account yet?"
              }),
              TextTui(h, look, { tone: "accent", children: "Create one" })
            )
          ]
        })
      ),
      TextTui(h, look, {
        tone: "muted",
        children: "tab next field   space toggle   ⏎ sign in   ctrl+c quit"
      })
    )
})

export default Screen.make({
  init: () => initial,
  update: {
    FocusedNext: ($) =>
      $.evolve({
        focus: (focus) =>
          fields[(fields.indexOf(focus) + 1) % fields.length] ?? "email"
      }),
    ToggledRemember: ($) => $.evolve({ remember: (remember) => !remember }),
    Submitted: ($) => $.evolve({ submitted: true })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "tab", message: Msg.FocusedNext() },
      { key: "space", message: Msg.ToggledRemember() },
      { key: "return", message: Msg.Submitted() }
    ])
  ],
  view
})
