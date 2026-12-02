import {
  LayoutContentReact,
  LayoutFooterReact,
  LayoutHeaderReact,
  LayoutPanelReact,
  LayoutReact
} from "@weft/components/layout-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

export const AppShell = () => (
  <LayoutReact style={{ minHeight: "16rem", width: "100%" }}>
    <LayoutHeaderReact>
      <TextReact weight="semibold">Acme</TextReact>
    </LayoutHeaderReact>
    <LayoutPanelReact as="nav" side="start">
      <VStackReact gap="2">
        <TextReact as="a" href="#inbox" size="2">
          Inbox
        </TextReact>
        <TextReact as="a" href="#archive" size="2" tone="muted">
          Archive
        </TextReact>
      </VStackReact>
    </LayoutPanelReact>
    <LayoutContentReact>
      <TextReact size="2">Pick a message to read it.</TextReact>
    </LayoutContentReact>
    <LayoutFooterReact>
      <TextReact size="1" tone="muted">
        © Acme
      </TextReact>
    </LayoutFooterReact>
  </LayoutReact>
)
