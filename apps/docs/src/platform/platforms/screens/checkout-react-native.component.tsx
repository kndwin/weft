import { ButtonReactNative } from "@weft/components/button-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { RadioGroupReactNative } from "@weft/components/radio-group-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SelectReactNative } from "@weft/components/select-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import {
  HStackReactNative,
  StackItemReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import type { ReactNode } from "react"
import { useState } from "react"

type Delivery = "standard" | "express"

const products = [
  { name: "Weft tote bag", quantity: 1, price: 24 },
  { name: "Token contract poster", quantity: 2, price: 36 }
]

const countries = [
  { value: "gb", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "au", label: "Australia" }
]

const deliveryItems = [
  { value: "standard", label: "Standard, 5 to 7 days, free" },
  { value: "express", label: "Express, 1 to 2 days, $12" }
]

const deliveryCosts = { standard: 0, express: 12 }

const money = (amount: number) => `$${amount.toFixed(2)}`

const getDeliveryLabel = (delivery: Delivery) =>
  (delivery === "express" && money(12)) || "Free"

const toDelivery = (value: string): Delivery =>
  (value === "express" && "express") || "standard"

const subtotal = products.reduce((sum, product) => sum + product.price, 0)

const itemCount = products.reduce((sum, product) => sum + product.quantity, 0)

const getPayLabel = (paid: boolean, total: number) =>
  `${(paid && "Paid") || "Pay"} ${money(total)}`

const Row = ({
  look,
  children
}: {
  readonly look: Look
  readonly children: ReactNode
}) => (
  <HStackReactNative look={look} justify="between" gap="3">
    {children}
  </HStackReactNative>
)

const Stack = ({
  look,
  children
}: {
  readonly look: Look
  readonly children: ReactNode
}) => (
  <VStackReactNative look={look} gap="2">
    {children}
  </VStackReactNative>
)

const Group = ({
  look,
  title,
  children
}: {
  readonly look: Look
  readonly title: string
  readonly children: ReactNode
}) => (
  <VStackReactNative look={look} gap="2">
    <VStackReactNative look={look} padX="1">
      <TextReactNative look={look} size="1" tone="muted" weight="medium" caps>
        {title}
      </TextReactNative>
    </VStackReactNative>
    <SectionReactNative look={look} surface="card" pad="4" gap="4">
      {children}
    </SectionReactNative>
  </VStackReactNative>
)

const Line = ({
  look,
  label,
  value
}: {
  readonly look: Look
  readonly label: string
  readonly value: string
}) => (
  <Row look={look}>
    <TextReactNative look={look} tone="muted">
      {label}
    </TextReactNative>
    <TextReactNative look={look}>{value}</TextReactNative>
  </Row>
)

export const Checkout = ({ look }: { readonly look: Look }) => {
  const [delivery, setDelivery] = useState<Delivery>("standard")
  const [paid, setPaid] = useState(false)
  const total = subtotal + deliveryCosts[delivery]
  return (
    <VStackReactNative look={look} gap="4">
      <Row look={look}>
        <TextReactNative look={look} tone="accent">
          ‹ Cart
        </TextReactNative>
        <TextReactNative look={look} size="3" weight="semibold">
          Checkout
        </TextReactNative>
        <TextReactNative look={look} tone="muted">
          {`${itemCount} items`}
        </TextReactNative>
      </Row>
      <Group look={look} title="Contact">
        <FieldReactNative look={look} label="Email" value="ada@example.com" />
      </Group>
      <Group look={look} title="Shipping">
        <FieldReactNative look={look} label="Full name" value="Ada Lovelace" />
        <FieldReactNative
          look={look}
          label="Address"
          value="12 St James's Square, London"
        />
        <SelectReactNative
          look={look}
          label="Country"
          value="gb"
          items={countries}
        />
        <Stack look={look}>
          <TextReactNative look={look} weight="semibold">
            Delivery
          </TextReactNative>
          <RadioGroupReactNative
            look={look}
            label="Delivery"
            value={delivery}
            items={deliveryItems}
            onValueChange={(value) => setDelivery(toDelivery(value))}
          />
        </Stack>
      </Group>
      <Group look={look} title="Payment">
        <FieldReactNative
          look={look}
          label="Card number"
          value="4242 4242 4242"
          focused
        />
        <HStackReactNative look={look} align="stretch" gap="3">
          <StackItemReactNative look={look} even>
            <FieldReactNative
              look={look}
              label="Expiry"
              value=""
              placeholder="MM/YY"
            />
          </StackItemReactNative>
          <StackItemReactNative look={look} even>
            <FieldReactNative
              look={look}
              label="CVC"
              value=""
              placeholder="123"
            />
          </StackItemReactNative>
        </HStackReactNative>
      </Group>
      <Group look={look} title="Order summary">
        <Stack look={look}>
          {products.map((product) => (
            <Line
              key={product.name}
              look={look}
              label={`${product.quantity} × ${product.name}`}
              value={money(product.price)}
            />
          ))}
        </Stack>
        <SeparatorReactNative look={look} />
        <Stack look={look}>
          <Line look={look} label="Subtotal" value={money(subtotal)} />
          <Line
            look={look}
            label="Delivery"
            value={getDeliveryLabel(delivery)}
          />
        </Stack>
      </Group>
      <SectionReactNative look={look} surface="muted" pad="4" gap="3">
        <Row look={look}>
          <TextReactNative look={look} weight="semibold">
            Total
          </TextReactNative>
          <TextReactNative look={look} size="4" weight="semibold">
            {money(total)}
          </TextReactNative>
        </Row>
        <ButtonReactNative
          look={look}
          tone="primary"
          label={getPayLabel(paid, total)}
          onPress={() => setPaid(true)}
        />
      </SectionReactNative>
    </VStackReactNative>
  )
}
