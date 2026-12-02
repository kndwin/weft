import { ButtonReactNative } from "@weft/components/button-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SelectReactNative } from "@weft/components/select-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import { ToggleGroupReactNative } from "@weft/components/toggle-group-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { Pressable, View } from "react-native"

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

type Category = (typeof categories)[number]["value"]

type Sort = (typeof sorts)[number]["value"]

type Tab = (typeof tabs)[number]

type Product = {
  readonly name: string
  readonly category: Category
  readonly label: string
  readonly price: number
  readonly inCart: number
}

const initialProducts: ReadonlyArray<Product> = [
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
]

const sorters: Record<
  Sort,
  (products: ReadonlyArray<Product>) => ReadonlyArray<Product>
> = {
  featured: (products) => products,
  low: (products) => [...products].sort((a, b) => a.price - b.price),
  high: (products) => [...products].sort((a, b) => b.price - a.price)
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

const getNextSort = (sort: Sort) =>
  sorts[(sorts.findIndex((entry) => entry.value === sort) + 1) % sorts.length]
    ?.value ?? sort

const getPicked = (value: ReadonlyArray<string>, current: Category) =>
  categories.find(
    (entry) => entry.value !== current && value.includes(entry.value)
  )?.value ?? current

const CartButton = ({
  look,
  count,
  onPress
}: {
  readonly look: Look
  readonly count: number
  readonly onPress: () => void
}) => {
  if (count === 0) {
    return (
      <ButtonReactNative look={look} size="1" label="Add" onPress={onPress} />
    )
  }
  return (
    <ButtonReactNative
      look={look}
      size="1"
      tone="primary"
      label={`✓ ${count}`}
      onPress={onPress}
    />
  )
}

const Card = ({
  look,
  product,
  onAdd
}: {
  readonly look: Look
  readonly product: Product
  readonly onAdd: () => void
}) => (
  <View style={{ flexGrow: 1, flexBasis: 0 }}>
    <SectionReactNative look={look} surface="card" pad="3" gap="2">
      <SectionReactNative look={look} surface="muted" pad="8" />
      <View style={{ flexDirection: "column", gap: 2, flexGrow: 1 }}>
        <TextReactNative look={look} size="2" weight="medium">
          {product.name}
        </TextReactNative>
        <TextReactNative look={look} size="1" tone="muted">
          {product.label}
        </TextReactNative>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <TextReactNative look={look} weight="semibold">
          {`$${product.price}`}
        </TextReactNative>
        <CartButton look={look} count={product.inCart} onPress={onAdd} />
      </View>
    </SectionReactNative>
  </View>
)

const TabLabel = ({
  look,
  label,
  active
}: {
  readonly look: Look
  readonly label: string
  readonly active: boolean
}) => {
  if (active) {
    return (
      <TextReactNative look={look} size="1" weight="semibold" tone="accent">
        {label}
      </TextReactNative>
    )
  }
  return (
    <TextReactNative look={look} size="1" tone="muted">
      {label}
    </TextReactNative>
  )
}

const TabBar = ({
  look,
  tab,
  count,
  onSelect
}: {
  readonly look: Look
  readonly tab: Tab
  readonly count: number
  readonly onSelect: (tab: Tab) => void
}) => (
  <View style={{ flexDirection: "column", gap: 8 }}>
    <SeparatorReactNative look={look} />
    <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
      {tabs.map((entry) => (
        <Pressable key={entry} onPress={() => onSelect(entry)}>
          <TabLabel
            look={look}
            label={(entry === "Cart" && `Cart (${count})`) || entry}
            active={entry === tab}
          />
        </Pressable>
      ))}
    </View>
  </View>
)

export const ProductGallery = ({ look }: { readonly look: Look }) => {
  const search = ""
  const [products, setProducts] = useState(initialProducts)
  const [category, setCategory] = useState<Category>("all")
  const [sort, setSort] = useState<Sort>("featured")
  const [tab, setTab] = useState<Tab>("Shop")
  const visible = getVisible(products, category, sort)
  const count = products.reduce((sum, product) => sum + product.inCart, 0)
  const total = products.reduce(
    (sum, product) => sum + product.inCart * product.price,
    0
  )
  const addToCart = (name: string) =>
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
  return (
    <View style={{ flexDirection: "column", gap: 16 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between"
        }}
      >
        <View style={{ flexDirection: "column", gap: 2 }}>
          <TextReactNative look={look} size="6" weight="semibold">
            Shop
          </TextReactNative>
          <TextReactNative look={look} size="2" tone="muted">
            {`${visible.length} of ${products.length} products`}
          </TextReactNative>
        </View>
        <TextReactNative look={look} tone="accent" weight="medium">
          {`Cart · $${total}`}
        </TextReactNative>
      </View>
      <FieldReactNative
        look={look}
        value={search}
        placeholder="Search products"
      />
      <ToggleGroupReactNative
        look={look}
        label="Category"
        size="1"
        items={categories}
        value={[category]}
        onValueChange={(value) => setCategory(getPicked(value, category))}
      />
      <SelectReactNative
        look={look}
        label="Sort by"
        value={sort}
        items={sorts}
        onOpenChange={() => setSort(getNextSort(sort))}
      />
      {getRows(visible, 2).map((row, rowIndex) => (
        <View key={rowIndex} style={{ flexDirection: "row", gap: 12 }}>
          {row.map((product) => (
            <Card
              key={product.name}
              look={look}
              product={product}
              onAdd={() => addToCart(product.name)}
            />
          ))}
        </View>
      ))}
      <TabBar look={look} tab={tab} count={count} onSelect={setTab} />
    </View>
  )
}
