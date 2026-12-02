import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { RadioGroupReactTui } from "@weft/components/radio-group-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SelectReactTui } from "@weft/components/select-react-tui"
import { SeparatorReactTui } from "@weft/components/separator-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import type { ReactNode } from "react"
import { useState } from "react"

const fields = [
  "email",
  "name",
  "address",
  "country",
  "delivery",
  "card",
  "expiry",
  "cvc"
] as const

type Focus = (typeof fields)[number]

type Step = "cart" | "details" | "pay"

type Delivery = "standard" | "express"

const keys = [
  { key: "tab", action: "next field" },
  { key: "↑↓", action: "delivery" },
  { key: "⏎", action: "pay" },
  { key: "esc", action: "back to cart" }
]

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

const otherDelivery: Record<Delivery, Delivery> = {
  standard: "express",
  express: "standard"
}

const money = (amount: number) => `$${amount.toFixed(2)}`

const getDeliveryLabel = (delivery: Delivery) =>
  (delivery === "express" && money(12)) || "Free"

const subtotal = products.reduce((sum, product) => sum + product.price, 0)

const itemCount = products.reduce((sum, product) => sum + product.quantity, 0)

const getNext = (focus: Focus) =>
  fields[(fields.indexOf(focus) + 1) % fields.length] ?? "email"

const Row = ({ children }: { readonly children: ReactNode }) => (
  <box
    style={{ flexDirection: "row", justifyContent: "space-between", gap: 2 }}
  >
    {children}
  </box>
)

const Inline = ({ children }: { readonly children: ReactNode }) => (
  <box style={{ flexDirection: "row", gap: 1 }}>{children}</box>
)

const Column = ({ children }: { readonly children: ReactNode }) => (
  <box style={{ flexDirection: "column", gap: 1, flexGrow: 1, flexBasis: 0 }}>
    {children}
  </box>
)

const Pane = ({
  look,
  title,
  children
}: {
  readonly look: Look
  readonly title: string
  readonly children: ReactNode
}) => (
  <SectionReactTui look={look} surface="card" pad="3" gap="2" title={title}>
    {children}
  </SectionReactTui>
)

const Bar = ({
  look,
  children
}: {
  readonly look: Look
  readonly children: ReactNode
}) => (
  <SectionReactTui look={look} surface="muted" pad="3">
    <Row>{children}</Row>
  </SectionReactTui>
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
  <Row>
    <TextReactTui look={look} tone="muted">
      {label}
    </TextReactTui>
    <TextReactTui look={look}>{value}</TextReactTui>
  </Row>
)

const Crumb = ({
  look,
  active,
  children
}: {
  readonly look: Look
  readonly active: boolean
  readonly children: string
}) => {
  if (active) {
    return (
      <TextReactTui look={look} weight="semibold">
        {children}
      </TextReactTui>
    )
  }
  return (
    <TextReactTui look={look} tone="muted">
      {children}
    </TextReactTui>
  )
}

export const Checkout = ({ look }: { readonly look: Look }) => {
  const [focus, setFocus] = useState<Focus>("card")
  const [delivery, setDelivery] = useState<Delivery>("standard")
  const [step, setStep] = useState<Step>("details")
  const total = subtotal + deliveryCosts[delivery]
  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocus(getNext)
    }
    if (key.name === "up" || key.name === "down") {
      setDelivery((current) => otherDelivery[current])
      setFocus("delivery")
    }
    if (key.name === "return") {
      setStep("pay")
    }
    if (key.name === "escape") {
      setStep("cart")
    }
  })
  return (
    <box style={{ flexDirection: "column", gap: 1, width: "100%" }}>
      <Bar look={look}>
        <Inline>
          <TextReactTui look={look} tone="accent" weight="semibold">
            weft shop
          </TextReactTui>
          <TextReactTui look={look} tone="muted">
            ·
          </TextReactTui>
          <TextReactTui look={look} weight="semibold">
            Checkout
          </TextReactTui>
        </Inline>
        <Inline>
          <Crumb look={look} active={step === "cart"}>
            Cart ›
          </Crumb>
          <Crumb look={look} active={step === "details"}>
            Details
          </Crumb>
          <Crumb look={look} active={step === "pay"}>
            › Pay
          </Crumb>
        </Inline>
      </Bar>
      <box style={{ flexDirection: "row", gap: 2, alignItems: "flex-start" }}>
        <Column>
          <Pane look={look} title="Contact">
            <FieldReactTui
              look={look}
              label="Email"
              value="ada@example.com"
              focused={focus === "email"}
            />
          </Pane>
          <Pane look={look} title="Shipping">
            <FieldReactTui
              look={look}
              label="Full name"
              value="Ada Lovelace"
              focused={focus === "name"}
            />
            <FieldReactTui
              look={look}
              label="Address"
              value="12 St James's Square, London"
              focused={focus === "address"}
            />
            <SelectReactTui
              look={look}
              label="Country"
              value="gb"
              focused={focus === "country"}
              items={countries}
            />
            <box style={{ flexDirection: "column" }}>
              <TextReactTui look={look} weight="semibold">
                Delivery
              </TextReactTui>
              <RadioGroupReactTui
                look={look}
                label="Delivery"
                value={delivery}
                focused={(focus === "delivery" && delivery) || undefined}
                items={deliveryItems}
              />
            </box>
          </Pane>
        </Column>
        <Column>
          <Pane look={look} title="Payment">
            <FieldReactTui
              look={look}
              label="Card number"
              value="4242 4242 4242"
              focused={focus === "card"}
            />
            <box style={{ flexDirection: "row", gap: 2 }}>
              <box style={{ flexGrow: 1, flexBasis: 0 }}>
                <FieldReactTui
                  look={look}
                  label="Expiry"
                  value=""
                  placeholder="MM/YY"
                  focused={focus === "expiry"}
                />
              </box>
              <box style={{ flexGrow: 1, flexBasis: 0 }}>
                <FieldReactTui
                  look={look}
                  label="CVC"
                  value=""
                  placeholder="123"
                  focused={focus === "cvc"}
                />
              </box>
            </box>
          </Pane>
          <Pane look={look} title="Order summary">
            <box style={{ flexDirection: "column" }}>
              {products.map((product) => (
                <Line
                  key={product.name}
                  look={look}
                  label={`${product.quantity} × ${product.name}`}
                  value={money(product.price)}
                />
              ))}
            </box>
            <SeparatorReactTui look={look} />
            <box style={{ flexDirection: "column" }}>
              <Line look={look} label="Subtotal" value={money(subtotal)} />
              <Line
                look={look}
                label="Delivery"
                value={getDeliveryLabel(delivery)}
              />
              <Row>
                <TextReactTui look={look} weight="semibold">
                  Total
                </TextReactTui>
                <TextReactTui look={look} weight="semibold">
                  {money(total)}
                </TextReactTui>
              </Row>
            </box>
            <ButtonReactTui
              look={look}
              tone="primary"
              label={`Pay ${money(total)}`}
            />
          </Pane>
        </Column>
      </box>
      <Bar look={look}>
        <box style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 3 }}>
          {keys.map(({ key, action }) => (
            <Inline key={key}>
              <TextReactTui look={look} weight="semibold">
                {key}
              </TextReactTui>
              <TextReactTui look={look} tone="muted">
                {action}
              </TextReactTui>
            </Inline>
          ))}
        </box>
        <TextReactTui look={look} tone="muted">
          {`${itemCount} items`}
        </TextReactTui>
      </Bar>
    </box>
  )
}
