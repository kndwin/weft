import { AvatarReact } from "@weft/components/avatar-react"
import { HStackReact, VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

const team = ["Ada Lovelace", "Grace Hopper", "Alan Turing"]

export const TeamList = () => (
  <VStackReact gap="3">
    {team.map((name) => (
      <HStackReact key={name} gap="3">
        <AvatarReact name={name} size="2" />
        <TextReact size="2" weight="medium">
          {name}
        </TextReact>
      </HStackReact>
    ))}
    <HStackReact gap="3">
      <AvatarReact name="Weft Bot" shape="square" size="2" hue="green" />
      <TextReact size="2" tone="muted">
        Weft Bot
      </TextReact>
    </HStackReact>
  </VStackReact>
)
