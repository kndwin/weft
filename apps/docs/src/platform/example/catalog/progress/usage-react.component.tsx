import { ButtonReact } from "@weft/components/button-react"
import { ProgressReact } from "@weft/components/progress-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const UploadStatus = () => {
  const [sent, setSent] = useState(3)
  const total = 8
  return (
    <VStackReact gap="3" style={{ width: "20rem" }}>
      <ProgressReact
        label="Uploading photos"
        value={sent}
        max={total}
        valueText={`${sent} of ${total}`}
      />
      <ButtonReact
        size="1"
        disabled={sent === total}
        onClick={() => setSent(Math.min(total, sent + 1))}
      >
        Send next
      </ButtonReact>
    </VStackReact>
  )
}
