import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { FieldsetTui } from "@weft/components/fieldset-tui"
import { NumberFieldTui } from "@weft/components/number-field-tui"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"

const products = [
  { name: "Weft tote bag", price: "$24.00", quantity: 1 },
  { name: "Token contract poster", price: "$36.00", quantity: 2 }
]

const Line = <Msg>(h: OpenTui.H<Msg>, look: Look, label: string, value: string) =>
  h.box
    .style({ flexDirection: "row", justifyContent: "space-between" })
    .children(TextTui(h, look, { tone: "muted", children: label }), TextTui(h, look, { children: value }))

const Total = <Msg>(h: OpenTui.H<Msg>, look: Look, label: string, value: string) =>
  h.box
    .style({ flexDirection: "row", justifyContent: "space-between" })
    .children(
      TextTui(h, look, { weight: "semibold", children: label }),
      TextTui(h, look, { weight: "semibold", children: value })
    )

export const CheckoutTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "row", gap: 2, alignItems: "flex-start", width: "100%" }).children(
    h.box.style({ flexDirection: "column", gap: 1, flexGrow: 1, flexBasis: 0 }).children(
      FieldsetTui(h, look, {
        legend: "Contact",
        children: [FieldTui(h, look, { label: "Email", value: "", placeholder: "you@example.com", focused: true })]
      }),
      FieldsetTui(h, look, {
        legend: "Shipping",
        children: [
          FieldTui(h, look, { label: "Full name", value: "Ada Lovelace" }),
          SelectTui(h, look, {
            value: "gb",
            items: [
              { value: "gb", label: "United Kingdom" },
              { value: "us", label: "United States" }
            ]
          }),
          RadioGroupTui(h, look, {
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
    h.box.style({ flexDirection: "column", flexGrow: 1, flexBasis: 0 }).children(
      SectionTui(h, look, {
        surface: "muted",
        pad: "2",
        gap: "1",
        title: "Order summary",
        children: [
          ...products.flatMap((product) => [
            Line(h, look, product.name, product.price),
            NumberFieldTui(h, look, { label: "Quantity", value: product.quantity, min: 0 })
          ]),
          SeparatorTui(h, look),
          Line(h, look, "Subtotal", "$60.00"),
          Line(h, look, "Delivery", "Free"),
          Total(h, look, "Total", "$60.00"),
          ButtonTui(h, look, { tone: "primary", label: "Pay $60.00" })
        ]
      })
    )
  )
