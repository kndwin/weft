import * as Loom from "@weft/loom/Loom"
import { Toaster } from "./toast.component.ts"

const saved = { id: "saved", title: "Saved", description: "Your changes are live.", type: "success" }
const failed = { id: "failed", title: "Couldn't save", description: "Check your connection.", type: "error" }
const synced = { id: "synced", title: "Synced", description: "Every device is up to date.", type: "success" }

export const ToastLoom = Loom.make({
  title: "Toast",
  args: { timeout: 0, limit: 3, body: "Saving shows a toast in the corner." },
  render: (h, args) => Toaster(h, { timeout: args.timeout, limit: args.limit, body: () => h.p.children(args.body) }),

  scenarios: {
    "shows a toast": [{ _tag: "RequestedAdd", toast: saved }],

    "shows a toast, then dismisses it": [
      { _tag: "RequestedAdd", toast: saved },
      { _tag: "ClickedClose", id: "saved" }
    ],

    "stacks past the limit": {
      args: { limit: 2 },
      steps: [
        { _tag: "RequestedAdd", toast: saved },
        { _tag: "RequestedAdd", toast: failed },
        { _tag: "RequestedAdd", toast: synced }
      ]
    },

    "closes on its own": {
      args: { timeout: 300 },
      steps: [{ _tag: "RequestedAdd", toast: saved }]
    }
  }
})
