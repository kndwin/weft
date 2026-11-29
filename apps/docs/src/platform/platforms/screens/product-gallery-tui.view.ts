import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { TextTui } from "@weft/components/text-tui"
import { ToggleGroupTui } from "@weft/components/toggle-group-tui"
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

const rows = [products.slice(0, 3), products.slice(3, 6)]

const categories = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "prints", label: "Prints" },
  { value: "accessories", label: "Accessories" }
]

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" }
]

const hints = [
  "←↑↓→ move",
  "⏎ add to cart",
  "/ search",
  "s sort",
  "c cart",
  "q quit"
]

type Product = (typeof products)[number]

const Card = <Msg>(h: OpenTui.H<Msg>, look: Look, product: Product) =>
  h.box.style({ flexDirection: "column", flexGrow: 1, flexBasis: 0 }).children(
    SectionTui(h, look, {
      surface: "card",
      pad: "2",
      gap: "1",
      children: [
        SectionTui(h, look, { surface: "muted", pad: "3", items: [" "] }),
        h.box
          .style({ flexDirection: "column", flexGrow: 1 })
          .children(
            TextTui(h, look, { weight: "semibold", children: product.name }),
            TextTui(h, look, { tone: "muted", children: product.category })
          ),
        h.box
          .style({
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
          })
          .children(
            TextTui(h, look, { weight: "semibold", children: product.price }),
            Match.value(product.inCart).pipe(
              Match.when(0, () => ButtonTui(h, look, { label: "Add" })),
              Match.orElse((count) =>
                ButtonTui(h, look, {
                  tone: "primary",
                  label: `Added · ${count}`
                })
              )
            )
          )
      ]
    }).style({ flexGrow: 1 })
  )

export const ProductGalleryTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box
    .style({ flexDirection: "column", gap: 1, width: "100%" })
    .children(
      h.box
        .style({ flexDirection: "row", justifyContent: "space-between" })
        .children(
          h.box
            .style({ flexDirection: "row", gap: 2 })
            .children(
              TextTui(h, look, { weight: "semibold", children: "Shop" }),
              TextTui(h, look, { tone: "muted", children: "6 of 6 products" })
            ),
          TextTui(h, look, {
            tone: "accent",
            weight: "semibold",
            children: "Cart: 2 · $42"
          })
        ),
      h.box
        .style({ flexDirection: "row", gap: 2, alignItems: "flex-end" })
        .children(
          h.box
            .style({ flexDirection: "column", flexGrow: 1 })
            .children(
              FieldTui(h, look, {
                label: "Search",
                value: "",
                placeholder: "Product name",
                focused: true
              })
            ),
          h.box
            .style({ flexDirection: "column" })
            .children(
              TextTui(h, look, { weight: "semibold", children: "Sort by" }),
              SelectTui(h, look, { value: "featured", items: sorts })
            )
        ),
      h.box
        .style({ flexDirection: "row" })
        .children(
          ToggleGroupTui(h, look, {
            label: "Category",
            items: categories,
            value: ["all"]
          })
        ),
      ...rows.map((row) =>
        h.box
          .style({ flexDirection: "row", gap: 2 })
          .children(...row.map((product) => Card(h, look, product)))
      ),
      TextTui(h, look, { tone: "muted", children: hints.join("   ") })
    )
