import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { Form } from "./form.component.ts"

const email = (root: HTMLElement) => HtmlLocator.getByRole(root, "textbox", { name: "Email" })

const pressSubmit = (root: HTMLElement) =>
  HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Create account" }))

export const FormLoom = Loom.make({
  title: "Form",
  args: {
    label: "Sign up",
    email: "",
    submits: 0
  },
  render: (h, args) =>
    Form(h, {
      label: args.label,
      onSubmit: () => ({ submits: args.submits + 1 }),
      children: [
        h.input
          .attr("type", "email")
          .attr("name", "email")
          .attr("aria-label", "Email")
          .value(args.email)
          .on("input", ({ value }) => ({ email: value })),
        h.button.attr("type", "submit").children("Create account")
      ]
    }),

  scenarios: {
    "submits with the button": [pressSubmit],

    "submits with enter": [(root: HTMLElement) => HtmlLocator.submit(email(root))],

    "submits a filled email twice": { args: { email: "ada@example.com" }, steps: [pressSubmit, pressSubmit] }
  }
})
