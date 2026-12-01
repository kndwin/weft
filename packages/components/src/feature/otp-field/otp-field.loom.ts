import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Redacted } from "effect"
import { OtpField } from "./otp-field.component.ts"

export const OtpFieldLoom = Loom.make({
  title: "OTP Field",
  args: {
    label: "Verification code",
    code: "",
    length: 6,
    disabled: false,
    complete: false
  },
  render: (h, args) =>
    OtpField(h, {
      label: args.label,
      length: args.length,
      disabled: args.disabled,
      value: Redacted.make(args.code),
      onUpdate: ({ value }) => ({ code: Redacted.value(value), complete: false }),
      onComplete: () => ({ complete: true })
    }),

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
