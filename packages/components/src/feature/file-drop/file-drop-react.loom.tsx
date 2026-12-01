import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FileDropReact } from "./file-drop-react.component.tsx"

export const FileDropReactLoom = LoomReact.make({
  title: "File Drop",
  args: {
    label: "Upload photos",
    trigger: "Choose photos",
    hint: "PNG or JPEG, or drop them here",
    accept: ["image/*"],
    multiple: true,
    disabled: false,
    picked: [] as ReadonlyArray<string>,
    rejected: null as string | null
  },
  render: (args, update) => (
    <FileDropReact
      label={args.label}
      trigger={args.trigger}
      hint={args.hint}
      accept={args.accept}
      multiple={args.multiple}
      disabled={args.disabled}
      onDragOverChange={() => update({})}
      onPick={(files) => update({ picked: files.map((file) => file.name), rejected: null })}
      onReject={(reason) => update({ rejected: reason })}
    />
  ),

  scenarios: {
    "drops one photo": [
      (root: HTMLElement) => {
        const data = new DataTransfer()
        data.items.add(new File(["x"], "beach.png", { type: "image/png" }))
        const zone = HtmlLocator.getByRole(root, "button", { name: "Choose photos" }).parentElement ?? root
        zone.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: data }))
      }
    ],

    "drops two photos": [
      (root: HTMLElement) => {
        const data = new DataTransfer()
        data.items.add(new File(["x"], "beach.png", { type: "image/png" }))
        const zone = HtmlLocator.getByRole(root, "button", { name: "Choose photos" }).parentElement ?? root
        zone.dispatchEvent(new DragEvent("dragenter", { bubbles: true, cancelable: true, dataTransfer: data }))
      },
      (root: HTMLElement) => {
        const data = new DataTransfer()
        data.items.add(new File(["x"], "beach.png", { type: "image/png" }))
        data.items.add(new File(["x"], "dunes.png", { type: "image/png" }))
        const zone = HtmlLocator.getByRole(root, "button", { name: "Choose photos" }).parentElement ?? root
        zone.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: data }))
      }
    ],

    "rejects two files when single": {
      args: { multiple: false },
      steps: [
        (root: HTMLElement) => {
          const data = new DataTransfer()
          data.items.add(new File(["x"], "beach.png", { type: "image/png" }))
          data.items.add(new File(["x"], "dunes.png", { type: "image/png" }))
          const zone = HtmlLocator.getByRole(root, "button", { name: "Choose photos" }).parentElement ?? root
          zone.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: data }))
        }
      ]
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
