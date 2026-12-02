import { ButtonReact } from "@weft/components/button-react"
import { FieldReact } from "@weft/components/field-react"
import { FieldsetReact } from "@weft/components/fieldset-react"
import { FormReact } from "@weft/components/form-react"
import { GridReact } from "@weft/components/grid-react"
import { NumberFieldReact } from "@weft/components/number-field-react"
import { RadioGroupReact } from "@weft/components/radio-group-react"
import { SectionReact } from "@weft/components/section-react"
import { SelectReact } from "@weft/components/select-react"
import { SeparatorReact } from "@weft/components/separator-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Checkout with order summary"
export const order = 1

type FieldName = "email" | "name" | "address" | "card" | "expiry" | "cvc"

const products = [
  { name: "Weft tote bag", price: 24 },
  { name: "Token contract poster", price: 18 }
]

const shipping = [
  { value: "standard", label: "Standard, 5 to 7 days, free", price: 0 },
  { value: "express", label: "Express, 1 to 2 days, $12", price: 12 }
]

const countries = [
  { value: "gb", label: "United Kingdom" },
  { value: "us", label: "United States" },
  { value: "au", label: "Australia" }
]

const formatPrice = (amount: number) => `$${amount.toFixed(2)}`

const Line = ({
  label,
  amount,
  strong = false
}: {
  label?: string
  amount?: string
  strong?: boolean
}) => (
  <HStackReact justify="between" gap="2">
    <TextReact
      size="2"
      tone={(strong && "default") || "muted"}
      weight={(strong && "semibold") || "regular"}
    >
      {label}
    </TextReact>
    <TextReact size="2">{amount}</TextReact>
  </HStackReact>
)

export const CheckoutOrder = () => {
  const [fields, setFields] = useState<Record<FieldName, string>>({
    email: "",
    name: "",
    address: "",
    card: "",
    expiry: "",
    cvc: ""
  })
  const [country, setCountry] = useState<string | null>("gb")
  const [method, setMethod] = useState("standard")
  const [quantities, setQuantities] = useState([1, 2])
  const [paid, setPaid] = useState(false)
  const field = (
    name: FieldName,
    label: string,
    type?: string,
    placeholder?: string
  ) => (
    <FieldReact
      key={name}
      label={label}
      type={type}
      placeholder={placeholder}
      value={fields[name]}
      onValueChange={(value) => setFields({ ...fields, [name]: value })}
    />
  )
  const subtotal = products.reduce(
    (sum, product, index) => sum + product.price * (quantities[index] ?? 0),
    0
  )
  const delivery =
    shipping.find((option) => option.value === method)?.price ?? 0
  const total = subtotal + delivery
  return (
    <HStackReact gap="6" align="start" wrap style={{ width: "100%" }}>
      <div>
        <FormReact
          label="Checkout"
          onSubmit={(event) => {
            event.preventDefault()
            setPaid(true)
          }}
        >
          <FieldsetReact legend="Contact">
            {field("email", "Email", "email")}
          </FieldsetReact>
          <FieldsetReact legend="Shipping">
            {field("name", "Full name")}
            {field("address", "Address")}
            <SelectReact
              label="Country"
              value={country}
              items={countries}
              onValueChange={setCountry}
            />
            <RadioGroupReact
              label="Delivery"
              value={method}
              items={shipping}
              onValueChange={(value) => setMethod(value ?? "standard")}
            />
          </FieldsetReact>
          <FieldsetReact legend="Payment">
            {field("card", "Card number", "text", "4242 4242 4242 4242")}
            <GridReact columns="2" gap="3">
              {field("expiry", "Expiry", "text", "MM / YY")}
              {field("cvc", "CVC")}
            </GridReact>
          </FieldsetReact>
          <ButtonReact type="submit" tone="primary">
            {(paid && "Order placed") || `Pay ${formatPrice(total)}`}
          </ButtonReact>
        </FormReact>
      </div>
      <StackItemReact grow>
        <SectionReact as="aside" surface="muted" pad="4" gap="4">
          <TextReact as="h3" weight="semibold">
            Order summary
          </TextReact>
          {products.map((product, index) => (
            <VStackReact key={product.name} gap="2">
              <Line
                label={product.name}
                amount={formatPrice(product.price * (quantities[index] ?? 0))}
              />
              <NumberFieldReact
                label="Quantity"
                value={quantities[index] ?? 0}
                min={0}
                max={9}
                onValueChange={(value) =>
                  setQuantities([
                    ...quantities.slice(0, index),
                    value ?? 0,
                    ...quantities.slice(index + 1)
                  ])
                }
              />
            </VStackReact>
          ))}
          <SeparatorReact />
          <Line label="Subtotal" amount={formatPrice(subtotal)} />
          <Line
            label="Delivery"
            amount={(delivery === 0 && "Free") || formatPrice(delivery)}
          />
          <Line label="Total" amount={formatPrice(total)} strong />
        </SectionReact>
      </StackItemReact>
    </HStackReact>
  )
}
