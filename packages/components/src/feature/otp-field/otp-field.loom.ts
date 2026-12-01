import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Redacted } from "effect"
import { OtpField } from "./otp-field.component.ts"

const slot = (root: HTMLElement, position: number) =>
  HtmlLocator.getByRole(root, "textbox", { name: new RegExp(` ${position} of \\d+$`) })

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
    "types the first digit": [(root: HTMLElement) => HtmlLocator.type(slot(root, 1), "4")],

    "fills the whole code": [(root: HTMLElement) => HtmlLocator.type(slot(root, 1), "123456")],

    "moves with the arrow keys": {
      args: { code: "12" },
      steps: [
        (root: HTMLElement) => HtmlLocator.keydown(slot(root, 1), "ArrowRight"),
        (root: HTMLElement) => HtmlLocator.keydown(slot(root, 2), "ArrowLeft")
      ]
    },

    "deletes the last digit": {
      args: { code: "123" },
      steps: [(root: HTMLElement) => HtmlLocator.keydown(slot(root, 3), "Backspace")]
    },

    "focus while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => slot(root, 1).focus()]
    }
  }
})
