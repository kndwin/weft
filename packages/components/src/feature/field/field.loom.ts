import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Field } from "./field.component.ts"

const control = (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" })

const typeEmail = (value: string) => (root: HTMLElement) => {
  const input = control(root)
  input.focus()
  HtmlLocator.type(input, value)
}

export const FieldLoom = Loom.make({
  title: "Field",
  args: {
    label: "Email",
    value: "",
    type: "email",
    placeholder: "ada@example.com",
    description: "We only use it to sign you in.",
    error: "Enter an email address like ada@example.com",
    invalid: false,
    disabled: false
  },
  render: (h, args) => Field(h, { ...args, onUpdate: ({ value }) => ({ value }) }),

  scenarios: {
    "types an email": [typeEmail("ada@example.com")],

    "focuses then leaves": [(root: HTMLElement) => control(root).focus(), (root: HTMLElement) => control(root).blur()],

    "fixes an invalid email": {
      args: { value: "ada@", invalid: true },
      steps: [typeEmail("ada@example.com"), (root: HTMLElement) => control(root).blur()]
    },

    "focus while disabled": {
      args: { disabled: true },
      quiet: true,
      steps: [(root: HTMLElement) => control(root).focus()]
    }
  }
})
