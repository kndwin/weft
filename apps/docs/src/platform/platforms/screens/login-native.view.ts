import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { CheckboxNative } from "@weft/components/checkbox-native"
import { FieldNative } from "@weft/components/field-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"

const Divider = <Msg>(h: UiNative.H<Msg>, look: Look, label: string) =>
  h.view
    .style({ flexDirection: "row", alignItems: "center", gap: 12 })
    .children(
      h.view.style({ flexGrow: 1 }).children(SeparatorNative(h, look)),
      TextNative(h, look, { size: "1", tone: "muted", children: label }),
      h.view.style({ flexGrow: 1 }).children(SeparatorNative(h, look))
    )

export const LoginNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 24, paddingTop: 24 }).children(
    h.view
      .style({ flexDirection: "column", gap: 4 })
      .children(
        TextNative(h, look, { size: "6", weight: "semibold", children: "Sign in to Weft" }),
        TextNative(h, look, { size: "2", tone: "muted", children: "Welcome back. Use your work email." })
      ),
    h.view.style({ flexDirection: "column", gap: 16 }).children(
      FieldNative(h, look, {
        label: "Email",
        type: "email",
        value: "ada.lovelace",
        invalid: true,
        error: "Enter the email you signed up with.",
        focused: true
      }),
      FieldNative(h, look, { label: "Password", type: "password", value: "analytical" }),
      h.view
        .style({ flexDirection: "row", alignItems: "center", justifyContent: "space-between" })
        .children(
          CheckboxNative(h, look, { checked: true, label: "Remember me" }),
          TextNative(h, look, { size: "2", tone: "accent", children: "Forgot password?" })
        ),
      ButtonNative(h, look, { tone: "primary", label: "Sign in" })
    ),
    Divider(h, look, "or"),
    h.view
      .style({ flexDirection: "column", gap: 12 })
      .children(
        ButtonNative(h, look, { label: "Continue with GitHub" }),
        ButtonNative(h, look, { label: "Continue with Google" })
      ),
    h.view
      .style({ flexDirection: "row", justifyContent: "center", gap: 4 })
      .children(
        TextNative(h, look, { size: "2", tone: "muted", children: "No account yet?" }),
        TextNative(h, look, { size: "2", tone: "accent", children: "Create one" })
      )
  )
