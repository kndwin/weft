import { FieldsetNative } from "@weft/components/fieldset-native"
import { FieldsetTui } from "@weft/components/fieldset-tui"
import { WithChildren } from "../children.view.ts"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "fieldset",
  layout: "row",
  showcase: [
    {
      legend: "Shipping address",
      children: [
        { component: "field", props: { label: "Street", value: "12 Market St" } },
        { component: "field", props: { label: "City", value: "London", description: "For delivery estimates." } }
      ]
    },
    {
      legend: "Billing details",
      disabled: true,
      children: [{ component: "field", props: { label: "Company", value: "Acme", disabled: true } }]
    }
  ],
  tui: {
    component: "FieldsetTui",
    module: "fieldset-tui",
    render: (h, look, props) => FieldsetTui(h, look as never, WithChildren(h, look, props, "tui") as never)
  },
  native: {
    component: "FieldsetNative",
    module: "fieldset-native",
    render: (h, look, props) => FieldsetNative(h, look as never, WithChildren(h, look, props, "native") as never)
  }
}
