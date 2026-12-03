import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SelectReactTui } from "@weft/components/select-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import { ToggleGroupReactTui } from "@weft/components/toggle-group-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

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

type Category = (typeof categories)[number]["value"]

type Sort = (typeof sorts)[number]["value"]

const initialProducts = [
  { name: "Weft tote bag", category: "accessories", price: 24, inCart: 1 },
  { name: "Token contract poster", category: "prints", price: 18, inCart: 1 },
  { name: "Warp and weft tee", category: "apparel", price: 32, inCart: 0 },
  { name: "Theme switcher mug", category: "accessories", price: 14, inCart: 0 },
  { name: "Dark mode hoodie", category: "apparel", price: 58, inCart: 0 },
  { name: "Woven grid print", category: "prints", price: 40, inCart: 0 }
]

type Product = (typeof initialProducts)[number]

const hints = [
  "←↑↓→ move",
  "⏎ add to cart",
  "s sort",
  "tab category",
  "ctrl+c quit"
]

const sorters: Record<
  Sort,
  (products: ReadonlyArray<Product>) => ReadonlyArray<Product>
> = {
  featured: (products) => products,
  low: (products) => products.toSorted((a, b) => a.price - b.price),
  high: (products) => products.toSorted((a, b) => b.price - a.price)
}

const getVisible = (
  products: ReadonlyArray<Product>,
  category: Category,
  sort: Sort
) =>
  sorters[sort](
    products.filter(
      (product) => category === "all" || product.category === category
    )
  )

const getRows = (products: ReadonlyArray<Product>, size: number) =>
  Array.from({ length: Math.ceil(products.length / size) }, (_, index) =>
    products.slice(index * size, index * size + size)
  )

const getLabel = (
  items: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  value: string
) => items.find((entry) => entry.value === value)?.label ?? value

const cycle = <A,>(values: ReadonlyArray<A>, current: A) =>
  values[(values.indexOf(current) + 1) % values.length] ?? current

const CartButton = ({
  look,
  count,
  focused
}: {
  readonly look: Look
  readonly count: number
  readonly focused: boolean
}) => {
  if (count === 0) {
    return <ButtonReactTui look={look} label="Add" focused={focused} />
  }
  return (
    <ButtonReactTui
      look={look}
      tone="primary"
      label={`Added · ${count}`}
      focused={focused}
    />
  )
}

const Card = ({
  look,
  product,
  focused
}: {
  readonly look: Look
  readonly product: Product
  readonly focused: boolean
}) => (
  <StackItemReactTui look={look} even>
    <SectionReactTui look={look} surface="card" grow pad="2" gap="1">
      <SectionReactTui look={look} surface="muted" pad="3" items={[" "]} />
      <StackItemReactTui look={look} grow>
        <TextReactTui look={look} weight="semibold">
          {product.name}
        </TextReactTui>
        <TextReactTui look={look} tone="muted">
          {getLabel(categories, product.category)}
        </TextReactTui>
      </StackItemReactTui>
      <HStackReactTui look={look} justify="between">
        <TextReactTui look={look} weight="semibold">
          {`$${product.price}`}
        </TextReactTui>
        <CartButton look={look} count={product.inCart} focused={focused} />
      </HStackReactTui>
    </SectionReactTui>
  </StackItemReactTui>
)

export const ProductGallery = ({ look }: { readonly look: Look }) => {
  const search = ""
  const [products, setProducts] = useState(initialProducts)
  const [category, setCategory] = useState<Category>("all")
  const [sort, setSort] = useState<Sort>("featured")
  const [focus, setFocus] = useState(-1)
  const visible = getVisible(products, category, sort)
  const count = products.reduce((sum, product) => sum + product.inCart, 0)
  const total = products.reduce(
    (sum, product) => sum + product.inCart * product.price,
    0
  )
  const move = (delta: number) => {
    const last = visible.length - 1
    if (focus < 0) {
      setFocus(Math.min(0, last))
      return
    }
    setFocus(Math.max(-1, Math.min(last, focus + delta)))
  }
  const addToCart = () => {
    const name = visible[focus]?.name
    setProducts(
      products.map(
        (product) =>
          (product.name === name && {
            ...product,
            inCart: product.inCart + 1
          }) ||
          product
      )
    )
  }
  useKeyboard((key) => {
    if (key.name === "left") {
      move(-1)
    }
    if (key.name === "right") {
      move(1)
    }
    if (key.name === "up") {
      move(-3)
    }
    if (key.name === "down") {
      move(3)
    }
    if (key.name === "return") {
      addToCart()
    }
    if (key.name === "s") {
      setSort(
        cycle(
          sorts.map((entry) => entry.value),
          sort
        )
      )
      setFocus(-1)
    }
    if (key.name === "tab") {
      setCategory(
        cycle(
          categories.map((entry) => entry.value),
          category
        )
      )
      setFocus(-1)
    }
  })
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <HStackReactTui look={look} align="stretch" justify="between">
          <HStackReactTui look={look} align="stretch" gap="4">
            <TextReactTui look={look} weight="semibold">
              Shop
            </TextReactTui>
            <TextReactTui look={look} tone="muted">
              {`${visible.length} of ${products.length} products`}
            </TextReactTui>
          </HStackReactTui>
          <TextReactTui look={look} tone="accent" weight="semibold">
            {`Cart: ${count} · $${total}`}
          </TextReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} align="end" gap="4">
          <StackItemReactTui look={look} grow>
            <FieldReactTui
              look={look}
              label="Search"
              value={search}
              placeholder="Product name"
              focused={focus < 0}
            />
          </StackItemReactTui>
          <VStackReactTui look={look}>
            <TextReactTui look={look} weight="semibold">
              Sort by
            </TextReactTui>
            <SelectReactTui look={look} value={sort} items={sorts} />
          </VStackReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} align="stretch">
          <ToggleGroupReactTui
            look={look}
            label="Category"
            items={categories}
            value={[category]}
          />
        </HStackReactTui>
        {getRows(visible, 3).map((row, rowIndex) => (
          <HStackReactTui key={rowIndex} look={look} align="stretch" gap="4">
            {row.map((product, index) => (
              <Card
                key={product.name}
                look={look}
                product={product}
                focused={focus === rowIndex * 3 + index}
              />
            ))}
          </HStackReactTui>
        ))}
        <TextReactTui look={look} tone="muted">
          {hints.join("   ")}
        </TextReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
