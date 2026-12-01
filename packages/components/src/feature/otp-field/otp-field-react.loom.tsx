import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { OtpFieldReact } from "./otp-field-react.component.tsx"

export const OtpFieldReactLoom = LoomReact.make({
  title: "OTP Field",
  args: {
    label: "Verification code",
    code: "",
    length: 6,
    disabled: false,
    complete: false,
    focused: false
  },
  render: (args, update) => (
    <OtpFieldReact
      label={args.label}
      length={args.length}
      disabled={args.disabled}
      value={args.code}
      onValueChange={(code) => update({ code, complete: false })}
      onValueComplete={() => update({ complete: true })}
      onFocus={() => update({ focused: true })}
      onBlur={() => update({ focused: false })}
    />
  ),

  scenarios: {
    "types the first digit": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: / 1 of \d+$/ }), "4")
    ],

    "fills the whole code": [
      (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: / 1 of \d+$/ }), "123456")
    ],

    "moves with the arrow keys": {
      args: { code: "12" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: / 1 of \d+$/ }), "ArrowRight"),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: / 2 of \d+$/ }), "ArrowLeft")
      ]
    },

    "deletes the last digit": {
      args: { code: "123" },
      steps: [
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: / 3 of \d+$/ }), "Backspace")
      ]
    },

    "focus while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: / 1 of \d+$/ }).focus()]
    }
  }
})
