import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { FormReact } from "./form-react.component.tsx"

export const FormReactLoom = LoomReact.make({
  title: "Form",
  args: {
    label: "Sign up",
    email: "",
    submits: 0
  },
  render: (args, update) => (
    <FormReact label={args.label} onFormSubmit={() => update({ submits: args.submits + 1 })}>
      <input
        type="email"
        name="email"
        aria-label="Email"
        value={args.email}
        onChange={(event) => update({ email: event.target.value })}
      />
      <button type="submit">Create account</button>
    </FormReact>
  ),

  scenarios: {
    "submits with the button": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Create account" }))
    ],

    "submits with enter": [
      (root: HTMLElement) => HtmlLocator.submit(HtmlLocator.getByRole(root, "textbox", { name: "Email" }))
    ],

    "submits a filled email twice": {
      args: { email: "ada@example.com" },
      steps: [
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Create account" })),
        (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Create account" }))
      ]
    }
  }
})
