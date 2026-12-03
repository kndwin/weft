import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TextTui } from "@weft/components/text-tui"
import { ToggleGroupTui } from "@weft/components/toggle-group-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Array, Match, Order, Schema } from "effect"

const categories = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "prints", label: "Prints" },
  { value: "accessories", label: "Accessories" }
] as const

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" }
] as const

const Category = Schema.Literals(categories.map((entry) => entry.value))

const Sort = Schema.Literals(sorts.map((entry) => entry.value))

const Msg = UiSchema.TaggedEnum({
  Moved: { delta: Schema.Number },
  AddedToCart: {},
  SortCycled: {},
  CategoryCycled: {}
})

const Product = Schema.Struct({
  name: Schema.String,
  category: Category,
  price: Schema.Number,
  inCart: Schema.Number
})

const Model = Schema.Struct({
  products: Schema.Array(Product),
  search: Schema.String,
  category: Category,
  sort: Sort,
  focus: Schema.Number
})

type Model = typeof Model.Type

type Product = typeof Product.Type

const Screen = OpenTui.component({
  name: "ProductGalleryScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: Model = {
  products: [
    { name: "Weft tote bag", category: "accessories", price: 24, inCart: 1 },
    { name: "Token contract poster", category: "prints", price: 18, inCart: 1 },
    { name: "Warp and weft tee", category: "apparel", price: 32, inCart: 0 },
    {
      name: "Theme switcher mug",
      category: "accessories",
      price: 14,
      inCart: 0
    },
    { name: "Dark mode hoodie", category: "apparel", price: 58, inCart: 0 },
    { name: "Woven grid print", category: "prints", price: 40, inCart: 0 }
  ],
  search: "",
  category: "all",
  sort: "featured",
  focus: -1
}

const hints = [
  "←↑↓→ move",
  "⏎ add to cart",
  "s sort",
  "tab category",
  "ctrl+c quit"
]

const byPrice = Order.mapInput(
  Order.Number,
  (product: Product) => product.price
)

const getVisible = (model: Model) => {
  const shown = model.products.filter(
    (product) => model.category === "all" || product.category === model.category
  )
  return Match.value(model.sort).pipe(
    Match.when("featured", () => shown),
    Match.when("low", () => Array.sort(shown, byPrice)),
    Match.when("high", () => Array.sort(shown, Order.flip(byPrice))),
    Match.exhaustive
  )
}

const getLabel = (
  items: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  value: string
) => items.find((entry) => entry.value === value)?.label ?? value

const cycle = <A>(values: ReadonlyArray<A>, current: A) =>
  values[(values.indexOf(current) + 1) % values.length] ?? current

const Card = <M>(
  h: OpenTui.H<M>,
  look: Look,
  product: Product,
  focused: boolean
) =>
  StackItemTui(h, look, {
    even: true,
    children: [
      SectionTui(h, look, {
        surface: "card",
        pad: "2",
        gap: "1",
        children: [
          SectionTui(h, look, { surface: "muted", pad: "3", items: [" "] }),
          StackItemTui(h, look, {
            grow: true,
            children: [
              TextTui(h, look, { weight: "semibold", children: product.name }),
              TextTui(h, look, {
                tone: "muted",
                children: getLabel(categories, product.category)
              })
            ]
          }),
          HStackTui(h, look, {
            justify: "between",
            children: [
              TextTui(h, look, {
                weight: "semibold",
                children: `$${product.price}`
              }),
              Match.value(product.inCart).pipe(
                Match.when(0, () =>
                  ButtonTui(h, look, { label: "Add", focused })
                ),
                Match.orElse((count) =>
                  ButtonTui(h, look, {
                    tone: "primary",
                    label: `Added · ${count}`,
                    focused
                  })
                )
              )
            ]
          })
        ]
      }).style({ flexGrow: 1 })
    ]
  })

export const view = Screen.view((h, model) => {
  const { look } = h.props
  const visible = getVisible(model)
  const count = model.products.reduce((sum, product) => sum + product.inCart, 0)
  const total = model.products.reduce(
    (sum, product) => sum + product.inCart * product.price,
    0
  )
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          HStackTui(h, look, {
            align: "stretch",
            justify: "between",
            children: [
              HStackTui(h, look, {
                align: "stretch",
                gap: "4",
                children: [
                  TextTui(h, look, { weight: "semibold", children: "Shop" }),
                  TextTui(h, look, {
                    tone: "muted",
                    children: `${visible.length} of ${model.products.length} products`
                  })
                ]
              }),
              TextTui(h, look, {
                tone: "accent",
                weight: "semibold",
                children: `Cart: ${count} · $${total}`
              })
            ]
          }),
          HStackTui(h, look, {
            align: "end",
            gap: "4",
            children: [
              StackItemTui(h, look, {
                grow: true,
                children: [
                  FieldTui(h, look, {
                    label: "Search",
                    value: model.search,
                    placeholder: "Product name",
                    focused: model.focus < 0
                  })
                ]
              }),
              VStackTui(h, look, {
                children: [
                  TextTui(h, look, { weight: "semibold", children: "Sort by" }),
                  SelectTui(h, look, { value: model.sort, items: sorts })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            align: "stretch",
            children: [
              ToggleGroupTui(h, look, {
                label: "Category",
                items: categories,
                value: [model.category]
              })
            ]
          }),
          ...Array.chunksOf(visible, 3).map((row, rowIndex) =>
            HStackTui(h, look, {
              align: "stretch",
              gap: "4",
              children: row.map((product, index) =>
                Card(h, look, product, model.focus === rowIndex * 3 + index)
              )
            })
          ),
          TextTui(h, look, { tone: "muted", children: hints.join("   ") })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    Moved: ($, { delta }) => {
      const last = getVisible($.model).length - 1
      return $.evolve({
        focus: (focus) =>
          Match.value(focus < 0).pipe(
            Match.when(true, () => Math.min(0, last)),
            Match.orElse(() => Math.max(-1, Math.min(last, focus + delta)))
          )
      })
    },
    AddedToCart: ($) => {
      const name = getVisible($.model)[$.model.focus]?.name
      return $.evolve({
        products: (products) =>
          products.map((product) =>
            Match.value(product.name === name).pipe(
              Match.when(true, () => ({
                ...product,
                inCart: product.inCart + 1
              })),
              Match.orElse(() => product)
            )
          )
      })
    },
    SortCycled: ($) =>
      $.evolve({
        sort: (sort) =>
          cycle(
            sorts.map((entry) => entry.value),
            sort
          ),
        focus: -1
      }),
    CategoryCycled: ($) =>
      $.evolve({
        category: (category) =>
          cycle(
            categories.map((entry) => entry.value),
            category
          ),
        focus: -1
      })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "left", message: Msg.Moved({ delta: -1 }) },
      { key: "right", message: Msg.Moved({ delta: 1 }) },
      { key: "up", message: Msg.Moved({ delta: -3 }) },
      { key: "down", message: Msg.Moved({ delta: 3 }) },
      { key: "return", message: Msg.AddedToCart() },
      { key: "s", message: Msg.SortCycled() },
      { key: "tab", message: Msg.CategoryCycled() }
    ])
  ],
  view
})
