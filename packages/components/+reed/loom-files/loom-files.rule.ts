import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { LoomFileKind } from "./loom.rule-file-kind.ts"
import { ReactLoomFileKind } from "../react-files/loom.rule-file-kind.ts"
import { NamedLoomLint } from "./named-loom.rule-lint.ts"
import { InlineStepsLint } from "./inline-steps.rule-lint.ts"

export const LoomFilesRule = Rule.make({
  id: "loom-files",
  description: RuleDescription.make({
    title: "Loom files",
    category: "Weft components",
    summary:
      "A `*.loom.ts` file sits next to a component and gives it a playground and scenarios in Loom (`/__weft/loom`, served by `@weft/vite` in dev). It exports each Loom by name, `export const SelectLoom = Loom.make({ title, args, render, scenarios })`, and has no default export. Loom shows every Loom a file exports.",
    points: [
      "`args` are the props the playground starts from.",
      "`render(h, args)` draws the component. A handler returns a partial args object, which Loom merges into the args, as a parent would.",
      "`scenarios` maps a name to a list of steps, or to `{ args, steps, quiet? }`. `quiet: true` marks a scenario that should send no messages, such as a click while disabled. A step is a message value (`SelectMessageSchema.RequestedOpen()`), sent to the instance whose message Schema accepts it, or a function `(root) => void` that drives the DOM with `HtmlLocator`.",
      'Each step is written out where it\'s used, so a scenario reads top to bottom on its own: `(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name: "Read" }))`. No helper at the top of the file that wraps `HtmlLocator`.'
    ],
    sections: [
      {
        heading: "React looms",
        paragraphs: [
          "A React component's loom is a `*-react.loom.tsx` next to it, `export const CheckboxReactLoom = LoomReact.make({ title, args, render, scenarios })` from `@weft/loom/loom-react`. It uses the same title as the Effect UI loom, and Loom shows it under the React renderer.",
          "`render(args, update)` returns React elements. `update(patch)` merges a partial args object into the args, and each call is one message on the timeline.",
          "Its steps are only `(root) => void` functions, written out the same way."
        ]
      },
      {
        heading: "Scenarios",
        paragraphs: [
          "Scenarios only compose messages. Loom shows each one's messages on a timeline you can scrub. Loom files are dev-only: they're left out of the package build, but published as source, and `weft add` copies a component's loom file next to it (`--no-loom` skips it). So a loom imports only its own component and the files next to it, plus `@weft/loom/loom` (or `@weft/loom/loom-react`) and `@effect/ui/html/testing`.",
          "Every component has one. `pnpm test:loom` opens each playground and plays each scenario in a browser, and fails on an error, an empty playground, or a scenario that sends fewer messages than it has steps."
        ]
      }
    ],
    examples: [
      RuleExample.make({
        file: "packages/components/src/feature/toggle/toggle.loom.ts",
        code: `
          import * as Loom from "@weft/loom/loom"

          export const ToggleLoom = Loom.make({
            title: "Toggle",
            args: { pressed: false },
            render: (h, args) => h.button.children(String(args.pressed)),
            scenarios: { "presses twice": [{ _tag: "Pressed" }, { _tag: "Pressed" }] }
          })
        `
      }),
      RuleExample.make({
        title: "a default export",
        file: "packages/components/src/feature/untitled/untitled.loom.ts",
        code: `
          import * as Loom from "@weft/loom/loom"

          export default Loom.make({ title: "Untitled", args: {}, render: (h) => h.div, scenarios: {} })
        `,
        flags: NamedLoomLint
      }),
      RuleExample.make({
        title: "a helper that wraps HtmlLocator",
        file: "packages/components/src/feature/checkbox/checkbox.loom.ts",
        code: `
          import * as Loom from "@weft/loom/loom"
          import { HtmlLocator } from "@effect/ui/html/testing"

          const box = (name: string) => (root: HTMLElement) =>
            HtmlLocator.click(HtmlLocator.getByRole(root, "checkbox", { name }))

          export const CheckboxLoom = Loom.make({
            title: "Checkbox",
            args: {},
            render: (h) => h.input,
            scenarios: { checks: [box("Read")] }
          })
        `,
        flags: InlineStepsLint
      })
    ]
  }),
  fileKinds: [LoomFileKind],
  appliesTo: [LoomFileKind, ReactLoomFileKind],
  linting: [NamedLoomLint, InlineStepsLint]
})
