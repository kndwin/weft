import * as RuleLint from "@kndwin/reed/RuleLint"

export const ImportsLint = RuleLint.make({
  id: "imports",
  message: "Theme recipe files import only @weft/* modules and effect.",
  pattern: { kind: "import_statement", has: { field: "source", not: { regex: "^[\"'](@weft/|effect[\"'])" } } }
})
