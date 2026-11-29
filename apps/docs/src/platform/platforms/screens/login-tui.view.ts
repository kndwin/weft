import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { CheckboxTui } from "@weft/components/checkbox-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"

const hints = ["tab next field", "space toggle", "⏎ sign in", "ctrl+c quit"]

const Divider = <Msg>(h: OpenTui.H<Msg>, look: Look, label: string) =>
  h.box
    .style({ flexDirection: "row", alignItems: "center", gap: 1 })
    .children(
      h.box.style({ flexGrow: 1, flexBasis: 0, height: 1, overflow: "hidden" }).children(SeparatorTui(h, look)),
      TextTui(h, look, { tone: "muted", children: label }),
      h.box.style({ flexGrow: 1, flexBasis: 0, height: 1, overflow: "hidden" }).children(SeparatorTui(h, look))
    )

export const LoginTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", alignItems: "center", gap: 1, width: "100%" }).children(
    h.box.style({ flexDirection: "column", width: 40 }).children(
      SectionTui(h, look, {
        surface: "card",
        pad: "4",
        gap: "1",
        children: [
          h.box
            .style({ flexDirection: "column" })
            .children(
              TextTui(h, look, { weight: "semibold", children: "Sign in to Weft" }),
              TextTui(h, look, { tone: "muted", children: "Welcome back. Use your work email." })
            ),
          FieldTui(h, look, {
            label: "Email",
            type: "email",
            value: "ada.lovelace",
            invalid: true,
            error: "Enter the email you signed up with.",
            focused: true
          }),
          FieldTui(h, look, { label: "Password", type: "password", value: "analytical" }),
          h.box
            .style({ flexDirection: "row", justifyContent: "space-between" })
            .children(
              CheckboxTui(h, look, { checked: true, label: "Remember me" }),
              TextTui(h, look, { tone: "accent", children: "Forgot password?" })
            ),
          ButtonTui(h, look, { tone: "primary", fill: true, label: "Sign in" }),
          Divider(h, look, "or"),
          h.box
            .style({ flexDirection: "row", gap: 2 })
            .children(
              h.box.style({ flexGrow: 1, flexBasis: 0 }).children(ButtonTui(h, look, { fill: true, label: "GitHub" })),
              h.box.style({ flexGrow: 1, flexBasis: 0 }).children(ButtonTui(h, look, { fill: true, label: "Google" }))
            ),
          h.box
            .style({ flexDirection: "row", gap: 1 })
            .children(
              TextTui(h, look, { tone: "muted", children: "No account yet?" }),
              TextTui(h, look, { tone: "accent", children: "Create one" })
            )
        ]
      })
    ),
    TextTui(h, look, { tone: "muted", children: hints.join("   ") })
  )
