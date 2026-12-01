import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"

export const FeatureFoldersRule = Rule.make({
  id: "feature-folders",
  description: RuleDescription.make({
    title: "Feature and platform folders",
    category: "Workspace",
    summary:
      "Every package with real code, every app and every tool (`tools/lint`) has the same `src/` layout, after [Bulletproof React](https://github.com/alan2207/bulletproof-react), adapted to `@effect/ui`: `main.ts` (apps only), `feature/<name>/` and `platform/<name>/`.",
    points: [
      "`feature/` holds one self-contained capability. In the docs app that's a page (`feature/component-docs`: route and view) or a panel (`feature/theme-builder`). In `@weft/components` it's a component (`feature/code-block`).",
      "`platform/` holds what several features share (`platform/theme`, `platform/token`, `platform/scale`), the runtime (`platform/engine`, `platform/vite`), and composition, which is allowed to import features (`platform/app`, `platform/manifest`, `platform/compile`).",
      "A feature never imports another feature. If two features need the same thing, it moves to `platform/`. If something needs to put features together, it lives in `platform/`.",
      "Imports go one way: `platform/<shared>` ← `feature/*` ← `platform/<composition>`. Theme packages (a single `*.theme.ts` at the root of `src/`) are exempt.",
      "The layout is checked by `config/layout` and the imports by `config/feature-isolation`, from `layout` in `reed.config.ts`."
    ],
    examples: [
      RuleExample.make({
        title: "a feature using the platform",
        file: "packages/example/src/feature/greet/greet.pure.ts",
        code: `
          import type { GetGreetingInput } from "../../platform/text/text.schema.ts"

          export const getGreeting = ({ name }: GetGreetingInput) => \`Hello, \${name}\`
        `
      })
    ]
  })
})
