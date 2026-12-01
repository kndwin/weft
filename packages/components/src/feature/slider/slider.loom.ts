import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Slider } from "./slider.component.ts"

export const SliderLoom = Loom.make({
  title: "Slider",
  args: {
    label: "Volume",
    value: 40,
    min: 0,
    max: 100,
    step: 1,
    disabled: false
  },
  render: (h, args) => Slider(h, { ...args, onMove: ({ value }) => ({ value }), onCommit: ({ value }) => ({ value }) }),

  scenarios: {
    "steps up with the arrow keys": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowRight"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowRight"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowUp")
    ],

    "jumps with shift": [
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowRight", { shift: true }),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowLeft", { shift: true })
    ],

    "goes to the ends": [
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "End"),
      (root: HTMLElement) => HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "Home")
    ],

    "steps by ten": {
      args: { step: 10, value: 50 },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowRight"),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowLeft"),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "slider", { name: "Volume" }), "ArrowLeft")
      ]
    }
  }
})
