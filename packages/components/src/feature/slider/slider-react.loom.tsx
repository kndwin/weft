import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { SliderReact } from "./slider-react.component.tsx"

export const SliderReactLoom = LoomReact.make({
  title: "Slider",
  args: {
    label: "Volume",
    value: 40,
    min: 0,
    max: 100,
    step: 1,
    disabled: false
  },
  render: (args, update) => (
    <SliderReact
      label={args.label}
      value={args.value}
      min={args.min}
      max={args.max}
      step={args.step}
      disabled={args.disabled}
      onValueChange={(value) => update({ value })}
      onValueCommitted={(value) => update({ value })}
    />
  ),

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
