import * as RuleLint from "@kndwin/reed/RuleLint"

const isComponentCall = (node: any): boolean =>
  node.callee?.type === "MemberExpression" &&
  node.callee.property?.name === "component" &&
  node.arguments?.length === 1 &&
  node.arguments[0]?.type === "ObjectExpression"

export const NoComponentLint = RuleLint.make({
  id: "no-component",
  message: "Html.component isn't data. Move it to a *.component.ts file.",
  check: ({ kind, report }) => {
    if (kind?.pure !== true) {
      return {}
    }
    return {
      CallExpression: (node) => {
        if (isComponentCall(node)) {
          report(node)
        }
      }
    }
  }
})
