import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { DeclarationFileKind } from "./d.rule-file-kind.ts"
import { TypeTestFileKind } from "./test-d.rule-file-kind.ts"
import { FixtureFileKind } from "./fixture.rule-file-kind.ts"
import { TsxTestFileKind } from "./test.rule-file-kind.ts"
import { NoBarrelsLint } from "./no-barrels.rule-lint.ts"
import { NoReexportsLint } from "./no-reexports.rule-lint.ts"
import { TestPlacementLint } from "./test-placement.rule-lint.ts"
import { MainInAppsLint } from "./main-in-apps.rule-lint.ts"

export const AllowedFileKindsRule = Rule.make({
  id: "allowed-file-kinds",
  description: RuleDescription.make({
    title: "File kinds",
    category: "Workspace",
    summary:
      "Every file under `packages/*/src` (laid out as `feature/` and `platform/`, see `feature-folders`), `packages/themes/*/src`, `apps/*/src`, `tools/*/src` and `test/` is one of these kinds. A kind is declared by the rule that owns it, in a `+reed/` folder that covers the file, and `config/file-kind` fails a file of no declared kind.",
    table: {
      head: ["file", "what it holds", "rule"],
      rows: [
        [
          "`*.component.ts`",
          "UI; the rule lives in `packages/components`, `packages/loom` and `apps/docs`",
          "`component-files`"
        ],
        ["`*.component.tsx`, `*.loom.tsx`", "the React version of a component, and its loom", "`react-files`"],
        [
          "`*.define.ts`, `*.update.ts`, `*.view.ts`, `*.command.ts`, `*.subscription.ts`, `*.route.ts`",
          "the parts of an `@effect/ui` component",
          "`component-parts`"
        ],
        [
          "`*.component.recipe.ts`, `*.component.recipe.web.ts`, `*.component.recipe.tui.ts`, `*.component.recipe.native.ts`",
          "a recipe, or its override for one engine target",
          "`component-recipe-files`"
        ],
        ["`*.token.ts`", "the token contract", "`token-files`"],
        ["`*.theme.ts`", "only `Theme.make(Tokens, …)`", "`theme-files`"],
        ["`*.make.ts`", "a module's interface: exports `make`", "`make-files`"],
        ["`*.loom.ts`", "a playground and scenarios for a component", "`loom-files`"],
        ["`*.schema.ts`", "Schemas and their types", "`schema-files`"],
        ["`*.constant.ts`", "plain values and their types", "`constant-files`"],
        ["`*.pure.ts`", "pure getters and composers", "`pure-files`"],
        ["`*.pure.map.ts`", "pure mappers, `mapXToY`", "`pure-files`"],
        ["`*.pure.predicate.ts`", "pure predicates, `is…`, `has…`, `should…`", "`pure-files`"],
        [
          "`*.pure.test.ts`, `*.pure.map.test.ts`, `*.pure.predicate.test.ts`",
          "the test for the pure file next to it",
          "`test-files`"
        ],
        ["`*.build.ts`", "build-time Node code (the CSS engine)", "`build-files`"],
        ["`*.d.ts`", "type declarations", "this rule"],
        [
          "`test/*.test.ts`, `test/*.test.tsx`, `test/*.test-d.ts`, `test/**/*.fixture.ts`",
          "tests and their inputs",
          "`test-files`, this rule"
        ],
        ["`main.ts`", "an app's entry (`apps/*` only)", "`reed.config.ts`, this rule"]
      ]
    },
    points: [
      'No barrels. No `index.ts`, and no `export … from "…"`. Packages list each module in `package.json` `exports`.',
      "kebab-case. Every folder and file name is lowercase words joined by `-`: `feature/code-block/code-block.parts.constant.ts`, `catalog/introduction/profile-card.component.ts`. Checked by `config/naming`.",
      "Tests live in `test/`, except a pure file's test, which sits next to it. `test/` holds only tests and fixtures.",
      "`main.ts` is an app's entry, so it only appears under `apps/*`."
    ],
    sections: [
      {
        heading: "Rule folders",
        paragraphs: [
          "A rule lives in `+reed/<rule>/` next to the code it covers: `<rule>.rule.ts` holds the description and examples, and each file kind and lint it uses has its own `<kind>.rule-file-kind.ts` or `<lint>.rule-lint.ts`.",
          "A rule covers files in the folder that holds `+reed/`, and below. Its examples are its tests (`pnpm test:rules`)."
        ]
      }
    ],
    examples: [
      RuleExample.make({
        file: "packages/example/src/platform/sizes/sizes.constant.ts",
        code: `export const sizes = ["sm", "md"] as const`
      }),
      RuleExample.make({
        title: "a re-export",
        file: "packages/example/src/platform/badge/re.pure.ts",
        code: `export { Badge } from "./badge.component.ts"`,
        flags: NoReexportsLint
      }),
      RuleExample.make({
        title: "tests in test/, a pure test next to its file",
        files: [
          "packages/example/src/platform/sizes/sizes.pure.ts",
          "packages/example/src/platform/sizes/sizes.pure.test.ts",
          "packages/example/test/render.test.ts",
          "packages/example/test/types.test-d.ts",
          "packages/example/test/fixtures/card.fixture.ts",
          "apps/example/src/main.ts"
        ]
      }),
      RuleExample.make({
        title: "a barrel",
        files: ["packages/example/src/platform/sizes/index.ts"],
        flags: NoBarrelsLint
      }),
      RuleExample.make({
        title: "a test in src/",
        files: ["packages/example/src/platform/sizes/sizes.test.ts"],
        flags: TestPlacementLint
      }),
      RuleExample.make({
        title: "a pure test in test/",
        files: ["packages/example/src/platform/sizes/sizes.pure.ts", "packages/example/test/sizes.pure.test.ts"],
        flags: TestPlacementLint
      }),
      RuleExample.make({
        title: "a source file in test/",
        files: ["packages/example/test/sizes.constant.ts"],
        flags: TestPlacementLint
      }),
      RuleExample.make({
        title: "main.ts in a package",
        files: ["packages/example/src/main.ts"],
        flags: MainInAppsLint
      })
    ]
  }),
  fileKinds: [DeclarationFileKind, TypeTestFileKind, FixtureFileKind, TsxTestFileKind],
  linting: [NoBarrelsLint, NoReexportsLint, TestPlacementLint, MainInAppsLint]
})
