import { ButtonLinkReact, ButtonReact } from "@weft/components/button-react"

export const title = "Usage"
export const order = 1

export const Toolbar = ({
  saving = false,
  onSave
}: {
  saving?: boolean
  onSave?: () => void
}) => (
  <div>
    <ButtonReact tone="primary" loading={saving} onClick={onSave}>
      Save
    </ButtonReact>
    <ButtonReact tone="neutral">Cancel</ButtonReact>
    <ButtonReact tone="ghost" size="1" label="More actions">
      ⋯
    </ButtonReact>
    <ButtonLinkReact tone="ghost" href="/help">
      Help
    </ButtonLinkReact>
  </div>
)
