import * as RuleLint from "@kndwin/reed/RuleLint"

export const ExportsLint = RuleLint.make({
  id: "exports",
  message: "A token file only exports Token*.make(prefix, keys) groups and the contract object.",
  pattern: {
    kind: "lexical_declaration",
    inside: { kind: "export_statement" },
    has: {
      kind: "variable_declarator",
      has: { field: "value", not: { any: [{ pattern: "$TOKEN.make($$$)" }, { kind: "object" }] } }
    }
  }
})
