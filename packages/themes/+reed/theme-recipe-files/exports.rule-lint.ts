import * as RuleLint from "@kndwin/reed/RuleLint"

export const ExportsLint = RuleLint.make({
  id: "exports",
  message: "A theme recipe file only exports `Recipe.makeForTheme(XRecipe, theme, Target)({ … })`.",
  pattern: {
    kind: "lexical_declaration",
    inside: { kind: "export_statement" },
    has: { kind: "variable_declarator", has: { field: "value", not: { pattern: "Recipe.makeForTheme($$$)($$$)" } } }
  }
})
