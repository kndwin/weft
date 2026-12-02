import { ButtonReact } from "@weft/components/button-react"
import { FieldReact } from "@weft/components/field-react"
import { GridReact } from "@weft/components/grid-react"
import { SectionReact } from "@weft/components/section-react"
import { SelectReact } from "@weft/components/select-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { ToggleGroupReact } from "@weft/components/toggle-group-react"
import { useState } from "react"

export const title = "Product grid"
export const order = 1

const products = [
  {
    id: "tote",
    name: "Weft tote bag",
    category: "accessories",
    price: 24,
    hue: "blue",
    featured: 1
  },
  {
    id: "poster",
    name: "Token contract poster",
    category: "prints",
    price: 18,
    hue: "amber",
    featured: 2
  },
  {
    id: "tee",
    name: "Warp and weft tee",
    category: "apparel",
    price: 32,
    hue: "green",
    featured: 3
  },
  {
    id: "mug",
    name: "Theme switcher mug",
    category: "accessories",
    price: 14,
    hue: "rose",
    featured: 4
  },
  {
    id: "hoodie",
    name: "Dark mode hoodie",
    category: "apparel",
    price: 58,
    hue: "blue",
    featured: 5
  },
  {
    id: "print",
    name: "Woven grid print",
    category: "prints",
    price: 40,
    hue: "green",
    featured: 6
  }
]

type Product = (typeof products)[number]

const categories = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "prints", label: "Prints" },
  { value: "accessories", label: "Accessories" }
]

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: low to high" },
  { value: "high", label: "Price: high to low" },
  { value: "name", label: "Name" }
]

const compare: Record<string, (a: Product, b: Product) => number> = {
  featured: (a, b) => a.featured - b.featured,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name)
}

const getCategoryLabel = (category: string) =>
  categories.find((c) => c.value === category)?.label ?? category

const ProductCard = ({
  product,
  inCart,
  onAdd
}: {
  product: Product
  inCart: number
  onAdd: () => void
}) => (
  <SectionReact as="li" surface="card" pad="3" gap="3">
    <div
      role="img"
      aria-label={product.name}
      style={{
        aspectRatio: "4 / 3",
        borderRadius: "var(--radius-control)",
        background: `linear-gradient(135deg, var(--hue-${product.hue}), var(--gray-3))`
      }}
    />
    <VStackReact gap="1">
      <TextReact weight="medium">{product.name}</TextReact>
      <TextReact size="1" tone="muted">
        {getCategoryLabel(product.category)}
      </TextReact>
    </VStackReact>
    <HStackReact justify="between" align="center" gap="2">
      <TextReact weight="semibold">${product.price}</TextReact>
      <ButtonReact
        size="1"
        tone={(inCart > 0 && "primary") || "neutral"}
        label={`Add ${product.name} to cart`}
        onClick={onAdd}
      >
        {(inCart > 0 && `Added · ${inCart}`) || "Add"}
      </ButtonReact>
    </HStackReact>
  </SectionReact>
)

export const ProductGallery = () => {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("featured")
  const [cart, setCart] = useState<ReadonlyArray<string>>([])
  const search = query.trim().toLowerCase()
  const shown = products
    .filter(
      (p) =>
        (category === "all" || p.category === category) &&
        p.name.toLowerCase().includes(search)
    )
    .toSorted(compare[sort] ?? compare.featured)
  const total = cart
    .map((id) => products.find((p) => p.id === id)?.price ?? 0)
    .reduce((sum, price) => sum + price, 0)
  return (
    <VStackReact gap="4" style={{ width: "100%" }}>
      <HStackReact justify="between" align="center" gap="3" wrap>
        <VStackReact gap="1">
          <TextReact as="h2" size="5" weight="semibold">
            Shop
          </TextReact>
          <TextReact as="p" size="2" tone="muted">
            {shown.length} of {products.length} products
          </TextReact>
        </VStackReact>
        <TextReact size="2" weight="medium" aria-live="polite">
          Cart: {cart.length} · ${total}
        </TextReact>
      </HStackReact>
      <HStackReact gap="3" align="end" wrap>
        <StackItemReact grow>
          <FieldReact
            label="Search"
            placeholder="Product name"
            value={query}
            onValueChange={setQuery}
          />
        </StackItemReact>
        <SelectReact
          label="Sort by"
          value={sort}
          items={sorts}
          onValueChange={(value) => setSort(value ?? "featured")}
        />
      </HStackReact>
      <HStackReact>
        <ToggleGroupReact
          label="Category"
          size="1"
          items={categories}
          value={[category]}
          onValueChange={(value) => setCategory(value[0] ?? "all")}
        />
      </HStackReact>
      {shown.length === 0 && (
        <SectionReact as="div" surface="muted" pad="6" gap="3">
          <TextReact as="p" weight="medium">
            No products match.
          </TextReact>
          <HStackReact>
            <ButtonReact
              size="1"
              onClick={() => {
                setQuery("")
                setCategory("all")
              }}
            >
              Clear filters
            </ButtonReact>
          </HStackReact>
        </SectionReact>
      )}
      {shown.length > 0 && (
        <GridReact
          as="ul"
          columns="3"
          gap="4"
          stack
          style={{ margin: 0, padding: 0, listStyle: "none" }}
        >
          {shown.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inCart={cart.filter((id) => id === product.id).length}
              onAdd={() => setCart([...cart, product.id])}
            />
          ))}
        </GridReact>
      )}
    </VStackReact>
  )
}
