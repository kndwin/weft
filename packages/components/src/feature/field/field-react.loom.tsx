import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FieldReact } from "./field-react.component.tsx"

export const FieldReactLoom = LoomReact.make({
  title: "Field",
  args: {
    label: "Email",
    value: "",
    type: "email",
    placeholder: "ada@example.com",
    description: "We only use it to sign you in.",
    error: "Enter an email address like ada@example.com",
    invalid: false,
    disabled: false,
    focused: false
  },
  render: (args, update) => (
    <FieldReact
      label={args.label}
      value={args.value}
      type={args.type}
      placeholder={args.placeholder}
      description={args.description}
      error={args.error}
      invalid={args.invalid}
      disabled={args.disabled}
      onValueChange={(value) => update({ value })}
      onFocus={() => update({ focused: true })}
      onBlur={() => update({ focused: false })}
    />
  ),

  scenarios: {
    "types an email": [
      (root: HTMLElement) => {
        const input = HtmlLocator.getByRole(root, "textbox", { name: "Email" })
        input.focus()
        HtmlLocator.type(input, "ada@example.com")
      }
    ],

    "focuses then leaves": [
      (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" }).focus(),
      (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" }).blur()
    ],

    "fixes an invalid email": {
      args: { value: "ada@", invalid: true },
      steps: [
        (root: HTMLElement) => {
          const input = HtmlLocator.getByRole(root, "textbox", { name: "Email" })
          input.focus()
          HtmlLocator.type(input, "ada@example.com")
        },
        (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" }).blur()
      ]
    },

    "focus while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" }).focus()]
    }
  }
})
