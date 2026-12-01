import * as Loom from "@weft/loom/loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Field } from "./field.component.ts"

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
