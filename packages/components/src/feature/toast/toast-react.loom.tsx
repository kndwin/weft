import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { useState, type ReactNode } from "react"
import { ToasterReact } from "./toast-react.component.tsx"

const PortalHost = ({ children }: { readonly children: (container: HTMLDivElement | null) => ReactNode }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  return <div ref={setContainer}>{children(container)}</div>
}

const saved = { id: "saved", title: "Saved", description: "Your changes are live.", type: "success" }
const failed = { id: "failed", title: "Couldn't save", description: "Check your connection.", type: "error" }
const synced = { id: "synced", title: "Synced", description: "Every device is up to date.", type: "success" }

export const ToastReactLoom = LoomReact.make({
  title: "Toast",
  args: { timeout: 0, limit: 3, body: "Saving shows a toast in the corner." },
  render: (args, update) => (
    <PortalHost>
      {(container) => (
        <ToasterReact
          container={container}
          timeout={args.timeout}
          limit={args.limit}
          body={(toasts) => (
            <div>
              <p>{args.body}</p>
              {[saved, failed, synced].map((toast) => (
                <button
                  key={toast.id}
                  type="button"
                  onClick={() => {
                    toasts.add({ ...toast, onClose: () => update({}) })
                    update({})
                  }}
                >
                  {`Show ${toast.title}`}
                </button>
              ))}
            </div>
          )}
        />
      )}
    </PortalHost>
  ),

  scenarios: {
    "shows a toast": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Saved" }))
    ],

    "shows a toast, then dismisses it": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Saved" })),
      (root: HTMLElement) =>
        root.querySelectorAll<HTMLElement>('[aria-label="Dismiss"]').forEach((close) => HtmlLocator.click(close))
    ],

    "stacks past the limit": {
      args: { limit: 2 },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Saved" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Couldn't save" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Synced" }))
      ]
    },

    "closes on its own": {
      args: { timeout: 300 },
      steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Show Saved" }))]
    }
  }
})
