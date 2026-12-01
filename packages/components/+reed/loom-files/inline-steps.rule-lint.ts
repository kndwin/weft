import * as RuleLint from "@kndwin/reed/RuleLint"

export const InlineStepsLint = RuleLint.make({
  id: "inline-steps",
  message:
    'Write each step inline, `(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Read" }))`, not through a helper that wraps HtmlLocator.',
  pattern: {
    kind: "lexical_declaration",
    inside: { kind: "program" },
    has: {
      kind: "variable_declarator",
      has: {
        kind: "arrow_function",
        has: {
          stopBy: "end",
          any: [
            { kind: "identifier", regex: "^HtmlLocator$" },
            { kind: "type_identifier", regex: "^HTMLElement$" }
          ]
        }
      }
    }
  }
})
