import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { BuildFileKind } from "./build.rule-file-kind.ts"

export const BuildFilesRule = Rule.make({
  id: "build-files",
  description: RuleDescription.make({
    title: "Build files",
    category: "File kinds",
    summary:
      "A `*.build.ts` file is build-time Node code: the Vite plugin and the Effect program that compiles style data into CSS. It never ships to the browser.",
    points: [
      "It may use `node:*`, the file system and Vite's server APIs.",
      "It stays generic: no tokens, kits or Effect UI. Those arrive through the adapter, a module whose `compile(value, exportName)` returns an `Output` (`src/rules.pure.ts`). The design system's adapter is `@weft/engine-html-css/adapter`.",
      "Logic that can be pure goes in a `*.pure.ts` with its test: serialising rules (`css.pure.ts`), class names (`hash.pure.ts`), recipes (`recipe.pure.ts`), the browser runtime (`runtime.pure.ts`) and code generation (`codegen.pure.ts`). The `.build.ts` files only load modules and wire Vite.",
      "Its exported functions say what kind of effect they have: `make…`, `load…`, `run…`, `compile…`, `watch…` or `scan…` (`function-names`)."
    ],
    examples: [
      RuleExample.make({
        file: "packages/example/src/platform/config/config.build.ts",
        code: `
          import { readFileSync } from "node:fs"

          export const loadConfig = (path: string) => JSON.parse(readFileSync(path, "utf8"))
        `
      })
    ]
  }),
  fileKinds: [BuildFileKind]
})
