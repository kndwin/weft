import { FieldNative } from "@weft/components/field-native"
import { FieldTui } from "@weft/components/field-tui"
import { FieldsetNative } from "@weft/components/fieldset-native"
import { FieldsetTui } from "@weft/components/fieldset-tui"
import type { PlatformEntry, Specimen } from "../platforms.schema.ts"

const fieldsOf = (props: Specimen) => (props["fields"] ?? []) as ReadonlyArray<Specimen>

export const Platform: PlatformEntry = {
  recipe: "fieldset",
  layout: "row",
  showcase: [
    {
      legend: "Shipping address",
      fields: [
        { label: "Street", value: "12 Market St" },
        { label: "City", value: "London", description: "For delivery estimates." }
      ]
    },
    {
      legend: "Billing details",
      disabled: true,
      fields: [{ label: "Company", value: "Acme" }]
    }
  ],
  tui: {
    component: "FieldsetTui",
    module: "fieldset-tui",
    render: (h, look, props) =>
      FieldsetTui(
        h,
        look as never,
        {
          ...props,
          children: fieldsOf(props).map((field) =>
            FieldTui(h, look as never, { ...field, disabled: props["disabled"] } as never)
          )
        } as never
      )
  },
  native: {
    component: "FieldsetNative",
    module: "fieldset-native",
    render: (h, look, props) =>
      FieldsetNative(
        h,
        look as never,
        {
          ...props,
          children: fieldsOf(props).map((field) => FieldNative(h, look as never, field as never))
        } as never
      )
  }
}
