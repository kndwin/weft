import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SeparatorNative } from "@weft/components/separator-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Array, Match, Order, Schema } from "effect"

const categories = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "prints", label: "Prints" },
  { value: "accessories", label: "Gifts" }
] as const

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" }
] as const

const tabs = ["Shop", "Search", "Cart", "Account"] as const

const Category = Schema.Literals(categories.map((entry) => entry.value))

const Sort = Schema.Literals(sorts.map((entry) => entry.value))

const Msg = UiSchema.TaggedEnum({
  AddedToCart: { name: Schema.String },
  CategorySelected: { category: Schema.String },
  SortCycled: {},
  TabSelected: { tab: Schema.Literals(tabs) }
})

type Msg = typeof Msg.Type

const Product = Schema.Struct({
  name: Schema.String,
  category: Category,
  label: Schema.String,
  price: Schema.Number,
  inCart: Schema.Number
})

const Model = Schema.Struct({
  products: Schema.Array(Product),
  search: Schema.String,
  category: Category,
  sort: Sort,
  tab: Schema.Literals(tabs)
})

type Model = typeof Model.Type

type Product = typeof Product.Type

const Screen = Native.component({
  name: "ProductGalleryScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: Model = {
  products: [
    {
      name: "Weft tote bag",
      category: "accessories",
      label: "Accessories",
      price: 24,
      inCart: 1
    },
    {
      name: "Token contract poster",
      category: "prints",
      label: "Prints",
      price: 18,
      inCart: 1
    },
    {
      name: "Warp and weft tee",
      category: "apparel",
      label: "Apparel",
      price: 32,
      inCart: 0
    },
    {
      name: "Theme switcher mug",
      category: "accessories",
      label: "Accessories",
      price: 14,
      inCart: 0
    },
    {
      name: "Dark mode hoodie",
      category: "apparel",
      label: "Apparel",
      price: 58,
      inCart: 0
    },
    {
      name: "Woven grid print",
      category: "prints",
      label: "Prints",
      price: 40,
      inCart: 0
    }
  ],
  search: "",
  category: "all",
  sort: "featured",
  tab: "Shop"
}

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

const Card = (h: Native.H<Msg>, look: Look, product: Product) =>
  StackItemNative(h, look, {
    even: true,
    children: [
      SectionNative(h, look, {
        surface: "card",
        pad: "3",
        gap: "2",
        children: [
          SectionNative(h, look, { surface: "muted", pad: "8" }),
          StackItemNative(h, look, {
            grow: true,
            children: [
              VStackNative(h, look, {
                gap: "1",
                children: [
                  TextNative(h, look, {
                    size: "2",
                    weight: "medium",
                    children: product.name
                  }),
                  TextNative(h, look, {
                    size: "1",
                    tone: "muted",
                    children: product.label
                  })
                ]
              })
            ]
          }),
          HStackNative(h, look, {
            justify: "between",
            children: [
              TextNative(h, look, {
                weight: "semibold",
                children: `$${product.price}`
              }),
              h.view
                .on("press", () => Msg.AddedToCart({ name: product.name }))
                .children(
                  Match.value(product.inCart).pipe(
                    Match.when(0, () =>
                      ButtonNative(h, look, { size: "1", label: "Add" })
                    ),
                    Match.orElse((count) =>
                      ButtonNative(h, look, {
                        size: "1",
                        tone: "primary",
                        label: `✓ ${count}`
                      })
                    )
                  )
                )
            ]
          })
        ]
      }).style({ flexGrow: 1 })
    ]
  })

const TabBar = (h: Native.H<Msg>, look: Look, model: Model, count: number) =>
  VStackNative(h, look, {
    gap: "2",
    children: [
      SeparatorNative(h, look),
      HStackNative(h, look, {
        align: "stretch",
        justify: "around",
        children: tabs.map((tab) => {
          const label = Match.value(tab).pipe(
            Match.when("Cart", () => `Cart (${count})`),
            Match.orElse(() => tab)
          )
          return h.view
            .on("press", () => Msg.TabSelected({ tab }))
            .children(
              Match.value(tab === model.tab).pipe(
                Match.when(true, () =>
                  TextNative(h, look, {
                    size: "1",
                    weight: "semibold",
                    tone: "accent",
                    children: label
                  })
                ),
                Match.orElse(() =>
                  TextNative(h, look, {
                    size: "1",
                    tone: "muted",
                    children: label
                  })
                )
              )
            )
        })
      })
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
  return VStackNative(h, look, {
    gap: "4",
    children: [
      HStackNative(h, look, {
        align: "end",
        justify: "between",
        children: [
          VStackNative(h, look, {
            gap: "1",
            children: [
              TextNative(h, look, {
                size: "6",
                weight: "semibold",
                children: "Shop"
              }),
              TextNative(h, look, {
                size: "2",
                tone: "muted",
                children: `${visible.length} of ${model.products.length} products`
              })
            ]
          }),
          TextNative(h, look, {
            tone: "accent",
            weight: "medium",
            children: `Cart · $${total}`
          })
        ]
      }),
      FieldNative(h, look, {
        value: model.search,
        placeholder: "Search products"
      }),
      ToggleGroupNative(h, look, {
        label: "Category",
        size: "1",
        items: categories,
        value: [model.category],
        onToggle: (category) => Msg.CategorySelected({ category })
      }),
      h.view
        .on("press", () => Msg.SortCycled())
        .children(
          SelectNative(h, look, {
            label: "Sort by",
            value: model.sort,
            items: sorts
          })
        ),
      ...Array.chunksOf(visible, 2).map((row) =>
        HStackNative(h, look, {
          align: "stretch",
          gap: "3",
          children: row.map((product) => Card(h, look, product))
        })
      ),
      TabBar(h, look, model, count)
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    AddedToCart: ($, { name }) =>
      $.evolve({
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
      }),
    CategorySelected: ($, { category }) =>
      $.evolve({
        category: (current) =>
          categories.find((entry) => entry.value === category)?.value ?? current
      }),
    SortCycled: ($) =>
      $.evolve({
        sort: (sort) =>
          sorts[
            (sorts.findIndex((entry) => entry.value === sort) + 1) %
              sorts.length
          ]?.value ?? sort
      }),
    TabSelected: ($, { tab }) => $.evolve({ tab })
  },
  view
})
