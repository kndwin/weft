import { AvatarReact } from "@weft/components/avatar-react"
import { ButtonReact } from "@weft/components/button-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

export const ProfileRow = () => (
  <HStackReact gap="3">
    <AvatarReact name="Ada Lovelace" size="2" />
    <StackItemReact grow>
      <VStackReact>
        <TextReact size="2" weight="medium">
          Ada Lovelace
        </TextReact>
        <TextReact size="1" tone="muted">
          ada@example.com
        </TextReact>
      </VStackReact>
    </StackItemReact>
    <ButtonReact tone="neutral" size="1">
      Message
    </ButtonReact>
  </HStackReact>
)
