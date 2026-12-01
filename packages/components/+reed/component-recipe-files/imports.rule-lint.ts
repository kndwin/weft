import * as RuleLint from "@kndwin/reed/RuleLint"

export const ImportsLint = RuleLint.make({
  id: "imports",
  message: "Recipe files import only @weft/* modules and local files, so they stay data.",
  pattern: { kind: "import_statement", has: { field: "source", not: { regex: "^[\"'](@weft/|\\.)" } } }
})
