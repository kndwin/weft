import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FileDrop } from "./file-drop.component.ts"

const zone = (root: HTMLElement) =>
  HtmlLocator.getByRole(root, "button", { name: "Choose photos" }).parentElement ?? root

const drag = (type: string, names: ReadonlyArray<string>) => (root: HTMLElement) => {
  const data = new DataTransfer()
  names.forEach((name) => data.items.add(new File(["x"], name, { type: "image/png" })))
  zone(root).dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: data }))
}

export const FileDropLoom = Loom.make({
  title: "File Drop",
  args: {
    label: "Upload photos",
    trigger: "Choose photos",
    hint: "PNG or JPEG, or drop them here",
    accept: ["image/*"],
    multiple: true,
    disabled: false,
    picked: [],
    rejected: null
  },
  render: (h, args) =>
    FileDrop(h, {
      label: args.label,
      trigger: args.trigger,
      hint: args.hint,
      accept: args.accept,
      multiple: args.multiple,
      disabled: args.disabled,
      onPick: ({ files }) => ({ picked: files.map((file) => file.name), rejected: null }),
      onReject: ({ reason }) => ({ rejected: reason })
    }),

  scenarios: {
    "drops one photo": [drag("drop", ["beach.png"])],

    "drops two photos": [drag("dragenter", ["beach.png"]), drag("drop", ["beach.png", "dunes.png"])],

    "rejects two files when single": {
      args: { multiple: false },
      steps: [drag("drop", ["beach.png", "dunes.png"])]
    },

    "click while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Choose photos" }))
      ]
    }
  }
})
