import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { SeparatorNative } from "@weft/components/separator-native"
import { TextNative } from "@weft/components/text-native"
import { ToggleGroupNative } from "@weft/components/toggle-group-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const products = [
  { name: "Weft tote bag", category: "Accessories", price: "$24", inCart: 1 },
  {
    name: "Token contract poster",
    category: "Prints",
    price: "$18",
    inCart: 1
  },
  { name: "Warp and weft tee", category: "Apparel", price: "$32", inCart: 0 },
  {
    name: "Theme switcher mug",
    category: "Accessories",
    price: "$14",
    inCart: 0
  },
  { name: "Dark mode hoodie", category: "Apparel", price: "$58", inCart: 0 },
  { name: "Woven grid print", category: "Prints", price: "$40", inCart: 0 }
]

const rows = [products.slice(0, 2), products.slice(2, 4), products.slice(4, 6)]

const categories = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "prints", label: "Prints" },
  { value: "accessories", label: "Gifts" }
]

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" }
]

const tabs = [
  { label: "Shop", current: true },
  { label: "Search", current: false },
  { label: "Cart (2)", current: false },
  { label: "Account", current: false }
]

type Product = (typeof products)[number]

const Card = <Msg>(h: UiNative.H<Msg>, look: Look, product: Product) =>
  h.view.style({ flexGrow: 1, flexBasis: 0 }).children(
    SectionNative(h, look, {
      surface: "card",
      pad: "3",
      gap: "2",
      children: [
        SectionNative(h, look, { surface: "muted", pad: "8" }),
        h.view
          .style({ flexDirection: "column", gap: 2, flexGrow: 1 })
          .children(
            TextNative(h, look, {
              size: "2",
              weight: "medium",
              children: product.name
            }),
            TextNative(h, look, {
              size: "1",
              tone: "muted",
              children: product.category
            })
          ),
        h.view
          .style({
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
          })
          .children(
            TextNative(h, look, {
              weight: "semibold",
              children: product.price
            }),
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
    }).style({ flexGrow: 1 })
  )

const TabBar = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 8 }).children(
    SeparatorNative(h, look),
    h.view
      .style({ flexDirection: "row", justifyContent: "space-around" })
      .children(
        ...tabs.map((tab) =>
          Match.value(tab.current).pipe(
            Match.when(true, () =>
              TextNative(h, look, {
                size: "1",
                weight: "semibold",
                tone: "accent",
                children: tab.label
              })
            ),
            Match.orElse(() =>
              TextNative(h, look, {
                size: "1",
                tone: "muted",
                children: tab.label
              })
            )
          )
        )
      )
  )

export const ProductGalleryNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view
    .style({ flexDirection: "column", gap: 16 })
    .children(
      h.view
        .style({
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between"
        })
        .children(
          h.view
            .style({ flexDirection: "column", gap: 2 })
            .children(
              TextNative(h, look, {
                size: "6",
                weight: "semibold",
                children: "Shop"
              }),
              TextNative(h, look, {
                size: "2",
                tone: "muted",
                children: "6 of 6 products"
              })
            ),
          TextNative(h, look, {
            tone: "accent",
            weight: "medium",
            children: "Cart · $42"
          })
        ),
      FieldNative(h, look, { value: "", placeholder: "Search products" }),
      ToggleGroupNative(h, look, {
        label: "Category",
        size: "1",
        items: categories,
        value: ["all"]
      }),
      SelectNative(h, look, {
        label: "Sort by",
        value: "featured",
        items: sorts
      }),
      ...rows.map((row) =>
        h.view
          .style({ flexDirection: "row", gap: 12 })
          .children(...row.map((product) => Card(h, look, product)))
      ),
      TabBar(h, look)
    )
