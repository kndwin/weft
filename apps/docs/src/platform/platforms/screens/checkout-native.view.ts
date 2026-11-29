import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { FieldsetNative } from "@weft/components/fieldset-native"
import { NumberFieldNative } from "@weft/components/number-field-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"

const products = [
  { name: "Weft tote bag", price: "$24.00", quantity: 1 },
  { name: "Token contract poster", price: "$36.00", quantity: 2 }
]

const Line = <Msg>(h: UiNative.H<Msg>, look: Look, label: string, value: string) =>
  h.view
    .style({ flexDirection: "row", justifyContent: "space-between" })
    .children(TextNative(h, look, { tone: "muted", children: label }), TextNative(h, look, { children: value }))

const Total = <Msg>(h: UiNative.H<Msg>, look: Look, label: string, value: string) =>
  h.view
    .style({ flexDirection: "row", justifyContent: "space-between" })
    .children(
      TextNative(h, look, { weight: "semibold", children: label }),
      TextNative(h, look, { weight: "semibold", children: value })
    )

export const CheckoutNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 16 }).children(
    h.view.style({ flexDirection: "column", gap: 16 }).children(
      FieldsetNative(h, look, {
        legend: "Contact",
        children: [FieldNative(h, look, { label: "Email", value: "", placeholder: "you@example.com", focused: true })]
      }),
      FieldsetNative(h, look, {
        legend: "Shipping",
        children: [
          FieldNative(h, look, { label: "Full name", value: "Ada Lovelace" }),
          SelectNative(h, look, {
            value: "gb",
            items: [
              { value: "gb", label: "United Kingdom" },
              { value: "us", label: "United States" }
            ]
          }),
          RadioGroupNative(h, look, {
            label: "Delivery",
            value: "standard",
            items: [
              { value: "standard", label: "Standard, 5 to 7 days, free" },
              { value: "express", label: "Express, 1 to 2 days, $12" }
            ]
          })
        ]
      })
    ),
    h.view.style({ flexDirection: "column" }).children(
      SectionNative(h, look, {
        surface: "muted",
        pad: "2",
        gap: "1",
        title: "Order summary",
        children: [
          ...products.flatMap((product) => [
            Line(h, look, product.name, product.price),
            NumberFieldNative(h, look, { label: "Quantity", value: product.quantity, min: 0 })
          ]),
          SeparatorNative(h, look),
          Line(h, look, "Subtotal", "$60.00"),
          Line(h, look, "Delivery", "Free"),
          Total(h, look, "Total", "$60.00"),
          ButtonNative(h, look, { tone: "primary", label: "Pay $60.00" })
        ]
      })
    )
  )
