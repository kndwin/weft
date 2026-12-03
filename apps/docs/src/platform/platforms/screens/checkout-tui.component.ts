import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { SeparatorTui } from "@weft/components/separator-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TextTui } from "@weft/components/text-tui"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

type Children<Msg> = ReadonlyArray<OpenTui.NoTextInput<Msg, unknown>>

const fields = [
  "email",
  "name",
  "address",
  "country",
  "delivery",
  "card",
  "expiry",
  "cvc"
] as const

const steps = ["cart", "details", "pay"] as const

const deliveries = ["standard", "express"] as const

const keys = [
  { key: "tab", action: "next field" },
  { key: "↑↓", action: "delivery" },
  { key: "⏎", action: "pay" },
  { key: "esc", action: "back to cart" }
]

const Msg = UiSchema.TaggedEnum({
  FocusedNext: {},
  ChangedDelivery: {},
  Paid: {},
  WentBack: {}
})

const Product = Schema.Struct({
  name: Schema.String,
  quantity: Schema.Number,
  price: Schema.Number
})

const Model = Schema.Struct({
  products: Schema.Array(Product),
  email: Schema.String,
  name: Schema.String,
  address: Schema.String,
  country: Schema.String,
  delivery: Schema.Literals(deliveries),
  card: Schema.String,
  expiry: Schema.String,
  cvc: Schema.String,
  focus: Schema.Literals(fields),
  step: Schema.Literals(steps)
})

const Screen = OpenTui.component({
  name: "CheckoutScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  products: [
    { name: "Weft tote bag", quantity: 1, price: 24 },
    { name: "Token contract poster", quantity: 2, price: 36 }
  ],
  email: "ada@example.com",
  name: "Ada Lovelace",
  address: "12 St James's Square, London",
  country: "gb",
  delivery: "standard",
  card: "4242 4242 4242",
  expiry: "",
  cvc: "",
  focus: "card",
  step: "details"
}

const money = (amount: number) => `$${amount.toFixed(2)}`

const getDeliveryCost = (delivery: typeof Model.Type.delivery) =>
  Match.value(delivery).pipe(
    Match.when("express", () => 12),
    Match.orElse(() => 0)
  )

const getDeliveryLabel = (delivery: typeof Model.Type.delivery) =>
  Match.value(delivery).pipe(
    Match.when("express", () => money(12)),
    Match.orElse(() => "Free")
  )

const getSubtotal = (model: typeof Model.Type) =>
  model.products.reduce((sum, product) => sum + product.price, 0)

const getTotal = (model: typeof Model.Type) =>
  getSubtotal(model) + getDeliveryCost(model.delivery)

const getItemCount = (model: typeof Model.Type) =>
  model.products.reduce((sum, product) => sum + product.quantity, 0)

const Row = <Msg>(h: OpenTui.H<Msg>, look: Look, children: Children<Msg>) =>
  HStackTui(h, look, {
    align: "stretch",
    justify: "between",
    gap: "4",
    children
  })

const Inline = <Msg>(h: OpenTui.H<Msg>, look: Look, children: Children<Msg>) =>
  HStackTui(h, look, { align: "stretch", gap: "2", children })

const Column = <Msg>(h: OpenTui.H<Msg>, look: Look, children: Children<Msg>) =>
  StackItemTui(h, look, {
    even: true,
    children: [VStackTui(h, look, { gap: "2", children })]
  })

const Half = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  child: OpenTui.NoTextInput<Msg, unknown>
) => StackItemTui(h, look, { even: true, children: [child] })

const Labelled = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  child: OpenTui.NoTextInput<Msg, unknown>
) =>
  VStackTui(h, look, {
    children: [TextTui(h, look, { weight: "semibold", children: label }), child]
  })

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
    children: [Row(h, look, children)]
  })

const Line = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  Row(h, look, [
    TextTui(h, look, { tone: "muted", children: label }),
    TextTui(h, look, { children: value })
  ])

const Crumb = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  active: boolean,
  children: string
) =>
  Match.value(active).pipe(
    Match.when(true, () => TextTui(h, look, { weight: "semibold", children })),
    Match.orElse(() => TextTui(h, look, { tone: "muted", children }))
  )

const Header = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  step: typeof Model.Type.step
) =>
  Bar(h, look, [
    Inline(h, look, [
      TextTui(h, look, {
        tone: "accent",
        weight: "semibold",
        children: "weft shop"
      }),
      TextTui(h, look, { tone: "muted", children: "·" }),
      TextTui(h, look, { weight: "semibold", children: "Checkout" })
    ]),
    Inline(h, look, [
      Crumb(h, look, step === "cart", "Cart ›"),
      Crumb(h, look, step === "details", "Details"),
      Crumb(h, look, step === "pay", "› Pay")
    ])
  ])

const Footer = <Msg>(h: OpenTui.H<Msg>, look: Look, count: number) =>
  Bar(h, look, [
    HStackTui(h, look, {
      align: "stretch",
      wrap: true,
      gap: "8",
      children: keys.map(({ key, action }) =>
        Inline(h, look, [
          TextTui(h, look, { weight: "semibold", children: key }),
          TextTui(h, look, { tone: "muted", children: action })
        ])
      )
    }),
    TextTui(h, look, { tone: "muted", children: `${count} items` })
  ])

const Shipping = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) =>
  Pane(h, look, "Shipping", [
    FieldTui(h, look, {
      label: "Full name",
      value: model.name,
      focused: model.focus === "name"
    }),
    FieldTui(h, look, {
      label: "Address",
      value: model.address,
      focused: model.focus === "address"
    }),
    SelectTui(h, look, {
      label: "Country",
      value: model.country,
      focused: model.focus === "country",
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
        value: model.delivery,
        focused: Match.value(model.focus).pipe(
          Match.when("delivery", () => model.delivery),
          Match.orElse(() => undefined)
        ),
        items: [
          { value: "standard", label: "Standard, 5 to 7 days, free" },
          { value: "express", label: "Express, 1 to 2 days, $12" }
        ]
      })
    )
  ])

const Payment = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) =>
  Pane(h, look, "Payment", [
    FieldTui(h, look, {
      label: "Card number",
      value: model.card,
      focused: model.focus === "card"
    }),
    HStackTui(h, look, {
      align: "stretch",
      gap: "4",
      children: [
        Half(
          h,
          look,
          FieldTui(h, look, {
            label: "Expiry",
            value: model.expiry,
            placeholder: "MM/YY",
            focused: model.focus === "expiry"
          })
        ),
        Half(
          h,
          look,
          FieldTui(h, look, {
            label: "CVC",
            value: model.cvc,
            placeholder: "123",
            focused: model.focus === "cvc"
          })
        )
      ]
    })
  ])

const Summary = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  model: typeof Model.Type
) =>
  Pane(h, look, "Order summary", [
    VStackTui(h, look, {
      children: model.products.map((product) =>
        Line(
          h,
          look,
          `${product.quantity} × ${product.name}`,
          money(product.price)
        )
      )
    }),
    SeparatorTui(h, look),
    VStackTui(h, look, {
      children: [
        Line(h, look, "Subtotal", money(getSubtotal(model))),
        Line(h, look, "Delivery", getDeliveryLabel(model.delivery)),
        Row(h, look, [
          TextTui(h, look, { weight: "semibold", children: "Total" }),
          TextTui(h, look, {
            weight: "semibold",
            children: money(getTotal(model))
          })
        ])
      ]
    }),
    ButtonTui(h, look, {
      tone: "primary",
      label: `Pay ${money(getTotal(model))}`
    })
  ])

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          Header(h, look, model.step),
          HStackTui(h, look, {
            align: "start",
            gap: "4",
            children: [
              Column(h, look, [
                Pane(h, look, "Contact", [
                  FieldTui(h, look, {
                    label: "Email",
                    value: model.email,
                    focused: model.focus === "email"
                  })
                ]),
                Shipping(h, look, model)
              ]),
              Column(h, look, [
                Payment(h, look, model),
                Summary(h, look, model)
              ])
            ]
          }),
          Footer(h, look, getItemCount(model))
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    FocusedNext: ($) =>
      $.evolve({
        focus: (focus) =>
          fields[(fields.indexOf(focus) + 1) % fields.length] ?? "email"
      }),
    ChangedDelivery: ($) =>
      $.evolve({
        delivery: (delivery) =>
          Match.value(delivery).pipe(
            Match.when("standard", () => "express" as const),
            Match.orElse(() => "standard" as const)
          ),
        focus: "delivery"
      }),
    Paid: ($) => $.evolve({ step: "pay" }),
    WentBack: ($) => $.evolve({ step: "cart" })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "tab", message: Msg.FocusedNext() },
      { key: "up", message: Msg.ChangedDelivery() },
      { key: "down", message: Msg.ChangedDelivery() },
      { key: "return", message: Msg.Paid() },
      { key: "escape", message: Msg.WentBack() }
    ])
  ],
  view
})
