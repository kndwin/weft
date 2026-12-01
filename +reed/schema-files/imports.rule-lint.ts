import * as RuleLint from "@kndwin/reed/RuleLint"

const isAllowed = (source: string): boolean =>
  source === "effect" ||
  source === "@effect/ui" ||
  (source.startsWith(".") && (source.endsWith(".schema.ts") || source.endsWith(".route.ts"))) ||
  /^@[\w-]+\/[\w-]+\/(?:[\w-]*-schema|\w*Schema)$/.test(source)

export const ImportsLint = RuleLint.make({
  id: "imports",
  message: "Import only from effect, @effect/ui or another *.schema.ts.",
  check: ({ report }) => ({
    ImportDeclaration: (node) => {
      if (!isAllowed(String(node.source?.value ?? ""))) {
        report(node)
      }
    }
  })
})
