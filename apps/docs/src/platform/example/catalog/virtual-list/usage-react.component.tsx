import { HStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { VirtualListReact } from "@weft/components/virtual-list-react"

export const title = "Usage"
export const order = 1

export const OrderLog = () => (
  <VirtualListReact
    label="Orders"
    count={10000}
    itemSize={36}
    renderItem={(index) => (
      <HStackReact justify="between" gap="3">
        <TextReact size="2">{`Order #${index + 1}`}</TextReact>
        <TextReact size="2" tone="muted" mono>
          {`$${((index * 37) % 500) + 10}.00`}
        </TextReact>
      </HStackReact>
    )}
  />
)
