import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SeparatorNative } from "@weft/components/separator-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import { type Look, LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

type Children<Msg> = ReadonlyArray<Native.NoTextInput<Msg, unknown>>

const deliveries = ["standard", "express"] as const

const Msg = UiSchema.TaggedEnum({
  ChangedDelivery: {},
  Paid: {}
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
  paid: Schema.Boolean
})

const Screen = Native.component({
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
  paid: false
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

const getPayLabel = (model: typeof Model.Type) =>
  Match.value(model.paid).pipe(
    Match.when(true, () => `Paid ${money(getTotal(model))}`),
    Match.orElse(() => `Pay ${money(getTotal(model))}`)
  )

const Row = <Msg>(h: Native.H<Msg>, look: Look, children: Children<Msg>) =>
  HStackNative(h, look, { justify: "between", gap: "3", children })

const Group = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  title: string,
  children: Children<Msg>
) =>
  VStackNative(h, look, {
    gap: "2",
    children: [
      VStackNative(h, look, {
        padX: "1",
        children: [
          TextNative(h, look, {
            size: "1",
            tone: "muted",
            weight: "medium",
            caps: true,
            children: title
          })
        ]
      }),
      SectionNative(h, look, { surface: "card", pad: "4", gap: "4", children })
    ]
  })

const Stack = <Msg>(h: Native.H<Msg>, look: Look, children: Children<Msg>) =>
  VStackNative(h, look, { gap: "2", children })

const Labelled = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  label: string,
  child: Native.NoTextInput<Msg, unknown>
) =>
  Stack(h, look, [
    TextNative(h, look, { weight: "semibold", children: label }),
    child
  ])

const Line = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  label: string,
  value: string
) =>
  Row(h, look, [
    TextNative(h, look, { tone: "muted", children: label }),
    TextNative(h, look, { children: value })
  ])

const TitleBar = <Msg>(h: Native.H<Msg>, look: Look, count: number) =>
  Row(h, look, [
    TextNative(h, look, { tone: "accent", children: "‹ Cart" }),
    TextNative(h, look, {
      size: "3",
      weight: "semibold",
      children: "Checkout"
    }),
    TextNative(h, look, { tone: "muted", children: `${count} items` })
  ])

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return VStackNative(h, look, {
    gap: "4",
    children: [
      TitleBar(h, look, getItemCount(model)),
      Group(h, look, "Contact", [
        FieldNative(h, look, { label: "Email", value: model.email })
      ]),
      Group(h, look, "Shipping", [
        FieldNative(h, look, { label: "Full name", value: model.name }),
        FieldNative(h, look, { label: "Address", value: model.address }),
        SelectNative(h, look, {
          label: "Country",
          value: model.country,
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
          h.view
            .on("press", () => Msg.ChangedDelivery())
            .children(
              RadioGroupNative(h, look, {
                label: "Delivery",
                value: model.delivery,
                items: [
                  { value: "standard", label: "Standard, 5 to 7 days, free" },
                  { value: "express", label: "Express, 1 to 2 days, $12" }
                ]
              })
            )
        )
      ]),
      Group(h, look, "Payment", [
        FieldNative(h, look, {
          label: "Card number",
          value: model.card,
          focused: true
        }),
        HStackNative(h, look, {
          align: "stretch",
          gap: "3",
          children: [
            StackItemNative(h, look, {
              even: true,
              children: [
                FieldNative(h, look, {
                  label: "Expiry",
                  value: model.expiry,
                  placeholder: "MM/YY"
                })
              ]
            }),
            StackItemNative(h, look, {
              even: true,
              children: [
                FieldNative(h, look, {
                  label: "CVC",
                  value: model.cvc,
                  placeholder: "123"
                })
              ]
            })
          ]
        })
      ]),
      Group(h, look, "Order summary", [
        Stack(
          h,
          look,
          model.products.map((product) =>
            Line(
              h,
              look,
              `${product.quantity} × ${product.name}`,
              money(product.price)
            )
          )
        ),
        SeparatorNative(h, look),
        Stack(h, look, [
          Line(h, look, "Subtotal", money(getSubtotal(model))),
          Line(h, look, "Delivery", getDeliveryLabel(model.delivery))
        ])
      ]),
      SectionNative(h, look, {
        surface: "muted",
        pad: "4",
        gap: "3",
        children: [
          Row(h, look, [
            TextNative(h, look, { weight: "semibold", children: "Total" }),
            TextNative(h, look, {
              size: "4",
              weight: "semibold",
              children: money(getTotal(model))
            })
          ]),
          h.view
            .on("press", () => Msg.Paid())
            .children(
              ButtonNative(h, look, {
                tone: "primary",
                label: getPayLabel(model)
              })
            )
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    ChangedDelivery: ($) =>
      $.evolve({
        delivery: (delivery) =>
          Match.value(delivery).pipe(
            Match.when("standard", () => "express" as const),
            Match.orElse(() => "standard" as const)
          )
      }),
    Paid: ($) => $.evolve({ paid: true })
  },
  view
})
