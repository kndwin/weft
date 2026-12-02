import { PreviewCardReact } from "@weft/components/preview-card-react"
import { TextReact } from "@weft/components/text-react"
import { VStackReact } from "@weft/components/stack-react"

export const title = "Usage"
export const order = 1

export const Paragraph = () => (
  <TextReact as="p">
    Every theme fills in the{" "}
    <PreviewCardReact trigger="token contract" href="#tokens" side="bottom">
      <VStackReact gap="1" style={{ maxWidth: "16rem" }}>
        <TextReact weight="semibold">Token contract</TextReact>
        <TextReact size="2" tone="muted">
          Typed CSS variables every theme fills in and every style reads.
        </TextReact>
      </VStackReact>
    </PreviewCardReact>
    , so components never hard-code a colour.
  </TextReact>
)
