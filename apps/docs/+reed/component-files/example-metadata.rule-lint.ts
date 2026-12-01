import * as RuleLint from "@kndwin/reed/RuleLint"

const isExportedConst = (node: any, name: string): boolean =>
  node.type === "ExportNamedDeclaration" &&
  node.declaration?.type === "VariableDeclaration" &&
  node.declaration.declarations.some((v: any) => v.id?.name === name)

export const ExampleMetadataLint = RuleLint.make({
  id: "example-metadata",
  message: "A docs example exports `title` and `order`, and its Html.component as the default export.",
  check: ({ filename, report }) => {
    if (!/(^|\/)src\/platform\/example\/catalog\/.+\.component\.ts$/.test(filename)) {
      return {}
    }
    return {
      Program: (node) => {
        const body = node.body ?? []
        const complete =
          body.some((n: any) => isExportedConst(n, "title")) &&
          body.some((n: any) => isExportedConst(n, "order")) &&
          body.some((n: any) => n.type === "ExportDefaultDeclaration")
        if (!complete) {
          report(node)
        }
      }
    }
  }
})
