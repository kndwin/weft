import { ButtonReact } from "@weft/components/button-react"
import { HStackReact } from "@weft/components/stack-react"
import { ToasterReact } from "@weft/components/toast-react"

export const title = "Usage"
export const order = 1

export const SaveButtons = () => (
  <ToasterReact
    timeout={5000}
    limit={3}
    body={(toasts) => (
      <HStackReact gap="2" justify="center">
        <ButtonReact
          tone="primary"
          onClick={() =>
            toasts.add({
              title: "Saved",
              description: "Your changes are live.",
              type: "success"
            })
          }
        >
          Save
        </ButtonReact>
        <ButtonReact
          tone="danger"
          onClick={() =>
            toasts.add({
              title: "Couldn't save",
              description: "Check your connection.",
              type: "error"
            })
          }
        >
          Fail
        </ButtonReact>
      </HStackReact>
    )}
  />
)
