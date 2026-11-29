import { FieldNative } from "@weft/components/field-native"
import { FieldTui } from "@weft/components/field-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "field",
  layout: "column",
  interact: { kind: "text" },
  showcase: [
    { label: "Name", value: "Ada Lovelace", description: "Shown on your profile." },
    { label: "Username", value: "ada", focused: true },
    {
      label: "Email",
      value: "ada@",
      invalid: true,
      error: "Enter an email address like ada@example.com"
    },
    { label: "Company", value: "", placeholder: "Acme Inc.", disabled: true }
  ],
  tui: {
    component: "FieldTui",
    module: "field-tui",
    render: (h, look, props) => FieldTui(h, look as never, props as never)
  },
  native: {
    component: "FieldNative",
    module: "field-native",
    render: (h, look, props) => FieldNative(h, look as never, props as never)
  }
}
