import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"

type Children<Msg> = ReadonlyArray<UiNative.NoTextInput<Msg, unknown>>

const products = [
  { name: "Weft tote bag", quantity: 1, price: "$24.00" },
  { name: "Token contract poster", quantity: 2, price: "$36.00" }
]

const Row = <Msg>(h: UiNative.H<Msg>, children: Children<Msg>) =>
  h.view
    .style({
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 12
    })
    .children(...children)

const Group = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  title: string,
  children: Children<Msg>
) =>
  h.view
    .style({ flexDirection: "column", gap: 8 })
    .children(
      h.view
        .style({ paddingHorizontal: 4 })
        .children(
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            weight: "medium",
            caps: true,
            children: title
          })
        ),
      SectionNative(h, look, { surface: "card", pad: "4", gap: "4", children })
    )

const Stack = <Msg>(h: UiNative.H<Msg>, children: Children<Msg>) =>
  h.view.style({ flexDirection: "column", gap: 8 }).children(...children)

const Labelled = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  label: string,
  child: UiNative.NoTextInput<Msg, unknown>
) =>
  Stack(h, [
    TextNative(h, look, { weight: "semibold", children: label }),
    child
  ])

const Line = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  Row(h, [
    TextNative(h, look, { tone: "muted", children: label }),
    TextNative(h, look, { children: value })
  ])

const TitleBar = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  Row(h, [
    TextNative(h, look, { tone: "accent", children: "‹ Cart" }),
    TextNative(h, look, {
      size: "3",
      weight: "semibold",
      children: "Checkout"
    }),
    TextNative(h, look, { tone: "muted", children: "3 items" })
  ])

const Shipping = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  Group(h, look, "Shipping", [
    FieldNative(h, look, { label: "Full name", value: "Ada Lovelace" }),
    FieldNative(h, look, {
      label: "Address",
      value: "12 St James's Square, London"
    }),
    SelectNative(h, look, {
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
      RadioGroupNative(h, look, {
        label: "Delivery",
        value: "standard",
        items: [
          { value: "standard", label: "Standard, 5 to 7 days, free" },
          { value: "express", label: "Express, 1 to 2 days, $12" }
        ]
      })
    )
  ])

const Payment = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  Group(h, look, "Payment", [
    FieldNative(h, look, {
      label: "Card number",
      value: "4242 4242 4242",
      focused: true
    }),
    h.view
      .style({ flexDirection: "row", gap: 12 })
      .children(
        h.view
          .style({ flex: 1 })
          .children(
            FieldNative(h, look, {
              label: "Expiry",
              value: "",
              placeholder: "MM/YY"
            })
          ),
        h.view
          .style({ flex: 1 })
          .children(
            FieldNative(h, look, {
              label: "CVC",
              value: "",
              placeholder: "123"
            })
          )
      )
  ])

const Summary = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  Group(h, look, "Order summary", [
    Stack(
      h,
      products.map((product) =>
        Line(h, look, `${product.quantity} × ${product.name}`, product.price)
      )
    ),
    SeparatorNative(h, look),
    Stack(h, [
      Line(h, look, "Subtotal", "$60.00"),
      Line(h, look, "Delivery", "Free")
    ])
  ])

const PayBar = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  SectionNative(h, look, {
    surface: "muted",
    pad: "4",
    gap: "3",
    children: [
      Row(h, [
        TextNative(h, look, { weight: "semibold", children: "Total" }),
        TextNative(h, look, {
          size: "4",
          weight: "semibold",
          children: "$60.00"
        })
      ]),
      ButtonNative(h, look, { tone: "primary", label: "Pay $60.00" })
    ]
  })

export const CheckoutNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view
    .style({ flexDirection: "column", gap: 20 })
    .children(
      TitleBar(h, look),
      Group(h, look, "Contact", [
        FieldNative(h, look, { label: "Email", value: "ada@example.com" })
      ]),
      Shipping(h, look),
      Payment(h, look),
      Summary(h, look),
      PayBar(h, look)
    )
