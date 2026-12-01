import * as RuleLint from "@kndwin/reed/RuleLint"

export const ExportsLint = RuleLint.make({
  id: "exports",
  message: "A recipe file only exports `Recipe.make(Kit)({ … })` or `Recipe.makeOverride(XBaseRecipe, Target)({ … })`.",
  pattern: {
    kind: "lexical_declaration",
    inside: { kind: "export_statement" },
    has: {
      kind: "variable_declarator",
      has: {
        field: "value",
        not: { any: [{ pattern: "Recipe.make($$$)($$$)" }, { pattern: "Recipe.makeOverride($$$)($$$)" }] }
      }
    }
  }
})
