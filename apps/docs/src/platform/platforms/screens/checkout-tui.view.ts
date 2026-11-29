import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"

type Children<Msg> = ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>>

const products = [
  { name: "Weft tote bag", quantity: 1, price: "$24.00" },
  { name: "Token contract poster", quantity: 2, price: "$36.00" }
]

const keys = [
  { key: "tab", action: "next field" },
  { key: "↑↓", action: "delivery" },
  { key: "⏎", action: "pay" },
  { key: "esc", action: "back to cart" }
]

const Row = <Msg>(h: OpenTui.H<Msg>, children: Children<Msg>) =>
  h.box
    .style({ flexDirection: "row", justifyContent: "space-between", gap: 2 })
    .children(...children)

const Inline = <Msg>(h: OpenTui.H<Msg>, children: Children<Msg>) =>
  h.box.style({ flexDirection: "row", gap: 1 }).children(...children)

const Column = <Msg>(h: OpenTui.H<Msg>, children: Children<Msg>) =>
  h.box
    .style({ flexDirection: "column", gap: 1, flexGrow: 1, flexBasis: 0 })
    .children(...children)

const Half = <Msg>(
  h: OpenTui.H<Msg>,
  child: OpenTui.NoTextInput<Msg, unknown>
) => h.box.style({ flexGrow: 1, flexBasis: 0 }).children(child)

const Labelled = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  child: OpenTui.NoTextInput<Msg, unknown>
) =>
  h.box
    .style({ flexDirection: "column" })
    .children(TextTui(h, look, { weight: "semibold", children: label }), child)

const Pane = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  title: string,
  children: Children<Msg>
) =>
  SectionTui(h, look, { surface: "card", pad: "3", gap: "2", title, children })

const Bar = <Msg>(h: OpenTui.H<Msg>, look: Look, children: Children<Msg>) =>
  SectionTui(h, look, {
    surface: "muted",
    pad: "3",
    children: [Row(h, children)]
  })

const Line = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  Row(h, [
    TextTui(h, look, { tone: "muted", children: label }),
    TextTui(h, look, { children: value })
  ])

const Header = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  Bar(h, look, [
    Inline(h, [
      TextTui(h, look, {
        tone: "accent",
        weight: "semibold",
        children: "weft shop"
      }),
      TextTui(h, look, { tone: "muted", children: "·" }),
      TextTui(h, look, { weight: "semibold", children: "Checkout" })
    ]),
    Inline(h, [
      TextTui(h, look, { tone: "muted", children: "Cart ›" }),
      TextTui(h, look, { weight: "semibold", children: "Details" }),
      TextTui(h, look, { tone: "muted", children: "› Pay" })
    ])
  ])

const Footer = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  Bar(h, look, [
    h.box
      .style({ flexDirection: "row", flexWrap: "wrap", columnGap: 3 })
      .children(
        ...keys.map(({ key, action }) =>
          Inline(h, [
            TextTui(h, look, { weight: "semibold", children: key }),
            TextTui(h, look, { tone: "muted", children: action })
          ])
        )
      ),
    TextTui(h, look, { tone: "muted", children: "3 items" })
  ])

const Shipping = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  Pane(h, look, "Shipping", [
    FieldTui(h, look, { label: "Full name", value: "Ada Lovelace" }),
    FieldTui(h, look, {
      label: "Address",
      value: "12 St James's Square, London"
    }),
    SelectTui(h, look, {
      label: "Country",
      value: "gb",
      items: [
        { value: "gb", label: "United Kingdom" },
        { value: "us", label: "United States" },
        { value: "au", label: "Australia" }
      ]
    }),
    Labelled(
      h,
      look,
      "Delivery",
      RadioGroupTui(h, look, {
        label: "Delivery",
        value: "standard",
        items: [
          { value: "standard", label: "Standard, 5 to 7 days, free" },
          { value: "express", label: "Express, 1 to 2 days, $12" }
        ]
      })
    )
  ])

const Payment = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  Pane(h, look, "Payment", [
    FieldTui(h, look, {
      label: "Card number",
      value: "4242 4242 4242",
      focused: true
    }),
    h.box
      .style({ flexDirection: "row", gap: 2 })
      .children(
        Half(
          h,
          FieldTui(h, look, {
            label: "Expiry",
            value: "",
            placeholder: "MM/YY"
          })
        ),
        Half(
          h,
          FieldTui(h, look, { label: "CVC", value: "", placeholder: "123" })
        )
      )
  ])

const Summary = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  Pane(h, look, "Order summary", [
    h.box
      .style({ flexDirection: "column" })
      .children(
        ...products.map((product) =>
          Line(h, look, `${product.quantity} × ${product.name}`, product.price)
        )
      ),
    SeparatorTui(h, look),
    h.box
      .style({ flexDirection: "column" })
      .children(
        Line(h, look, "Subtotal", "$60.00"),
        Line(h, look, "Delivery", "Free"),
        Row(h, [
          TextTui(h, look, { weight: "semibold", children: "Total" }),
          TextTui(h, look, { weight: "semibold", children: "$60.00" })
        ])
      ),
    ButtonTui(h, look, { tone: "primary", label: "Pay $60.00" })
  ])

export const CheckoutTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box
    .style({ flexDirection: "column", gap: 1, width: "100%" })
    .children(
      Header(h, look),
      h.box
        .style({ flexDirection: "row", gap: 2, alignItems: "flex-start" })
        .children(
          Column(h, [
            Pane(h, look, "Contact", [
              FieldTui(h, look, { label: "Email", value: "ada@example.com" })
            ]),
            Shipping(h, look)
          ]),
          Column(h, [Payment(h, look), Summary(h, look)])
        ),
      Footer(h, look)
    )
