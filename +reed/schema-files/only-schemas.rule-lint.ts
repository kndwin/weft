import * as RuleLint from "@kndwin/reed/RuleLint"

const schemaRoots = new Set(["Schema", "UiSchema"])

const getRoot = (node: any): string | undefined => {
  if (node?.type === "Identifier") {
    return node.name
  }
  if (node?.type === "MemberExpression") {
    return getRoot(node.object)
  }
  if (node?.type === "CallExpression") {
    return getRoot(node.callee)
  }
  if (node?.type === "TSAsExpression" || node?.type === "TSSatisfiesExpression") {
    return getRoot(node.expression)
  }
  return undefined
}

const isSchema = (init: any): boolean => init?.type === "CallExpression" && schemaRoots.has(getRoot(init) ?? "")

export const OnlySchemasLint = RuleLint.make({
  id: "only-schemas",
  message: "Export only Schemas, built with Schema.* or UiSchema.*.",
  check: ({ report }) => ({
    ExportNamedDeclaration: (node) => {
      const d = node.declaration
      if (d === null || d === undefined || String(d.type).startsWith("TS")) {
        return
      }
      if (d.type !== "VariableDeclaration" || !d.declarations.every((v: any) => isSchema(v.init))) {
        report(node)
      }
    }
  })
})
