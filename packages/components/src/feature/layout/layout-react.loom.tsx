import * as LoomReact from "@weft/loom/loom-react"
import type { ComponentProps } from "react"
import {
  LayoutContentReact,
  LayoutFooterReact,
  LayoutHeaderReact,
  LayoutPanelReact,
  LayoutReact
} from "./layout-react.component.tsx"

export const LayoutReactLoom = LoomReact.make({
  title: "Layout",
  args: {
    side: "start" as ComponentProps<typeof LayoutPanelReact>["side"],
    flush: false,
    header: "Header",
    panel: "Panel",
    content: "Content",
    footer: "Footer"
  },
  render: (args) => (
    <LayoutReact style={{ minHeight: "16rem", width: "100%" }}>
      <LayoutHeaderReact>{args.header}</LayoutHeaderReact>
      <LayoutPanelReact as="nav" side={args.side} flush={args.flush}>
        {args.panel}
      </LayoutPanelReact>
      <LayoutContentReact>{args.content}</LayoutContentReact>
      <LayoutFooterReact>{args.footer}</LayoutFooterReact>
    </LayoutReact>
  ),
  scenarios: {}
})
