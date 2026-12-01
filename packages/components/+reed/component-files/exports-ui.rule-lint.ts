import * as RuleLint from "@kndwin/reed/RuleLint"

export const ExportsUiLint = RuleLint.make({
  id: "exports-ui",
  message: "A *.component.ts file exports UI, an Html.component, a view function or Element.make(Style).",
  pattern: {
    kind: "program",
    not: {
      has: {
        stopBy: "end",
        any: [
          { pattern: "$HTML.component({ $$$ })" },
          { pattern: "Element.make($STYLE)" },
          { kind: "export_statement", has: { stopBy: "end", kind: "arrow_function" } }
        ]
      }
    }
  }
})
