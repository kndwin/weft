import * as RuleLint from "@kndwin/reed/RuleLint"

export const ImportsLint = RuleLint.make({
  id: "imports",
  message: "Token files import only @weft/* modules.",
  pattern: { kind: "import_statement", has: { field: "source", not: { regex: "^[\"'](@weft/|\\.)" } } }
})
