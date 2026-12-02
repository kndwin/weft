import { SeparatorReact } from "@weft/components/separator-react"
import { HStackReact, VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

export const ProfileCard = () => (
  <VStackReact gap="3" style={{ maxWidth: "20rem" }}>
    <TextReact weight="semibold">Ada Lovelace</TextReact>
    <TextReact size="2" tone="muted">
      Writes the first programs for the Analytical Engine.
    </TextReact>
    <SeparatorReact />
    <HStackReact gap="3" align="center" style={{ height: "1.25rem" }}>
      <TextReact as="a" href="#posts" size="2" tone="accent">
        Posts
      </TextReact>
      <SeparatorReact orientation="vertical" />
      <TextReact as="a" href="#followers" size="2" tone="accent">
        Followers
      </TextReact>
    </HStackReact>
  </VStackReact>
)
