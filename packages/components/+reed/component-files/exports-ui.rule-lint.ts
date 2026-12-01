import * as RuleLint from "@kndwin/reed/RuleLint"

export const ExportsUiLint = RuleLint.make({
  id: "exports-ui",
  message:
    "A *.component.ts file exports UI, an Html.component, a view function, EffectUIStyle.make(Style) or ReactStyle.make(Style)(Part).",
  pattern: {
    kind: "program",
    not: {
      has: {
        stopBy: "end",
        any: [
          { pattern: "$HTML.component({ $$$ })" },
          { pattern: "EffectUIStyle.make($STYLE)" },
          { pattern: "ReactStyle.make($$$ARGS)($PART)" },
          { kind: "export_statement", has: { stopBy: "end", kind: "arrow_function" } }
        ]
      }
    }
  }
})
