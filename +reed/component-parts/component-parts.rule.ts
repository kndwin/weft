import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { DefineFileKind } from "./define.rule-file-kind.ts"
import { UpdateFileKind } from "./update.rule-file-kind.ts"
import { ViewFileKind } from "./view.rule-file-kind.ts"
import { CommandFileKind } from "./command.rule-file-kind.ts"
import { SubscriptionFileKind } from "./subscription.rule-file-kind.ts"
import { RouteFileKind } from "./route.rule-file-kind.ts"
import { CommandsInCommandFilesLint } from "./commands-in-command-files.rule-lint.ts"

export const ComponentPartsRule = Rule.make({
  id: "component-parts",
  description: RuleDescription.make({
    title: "Component parts",
    category: "Client · effect-ui",
    summary:
      "A stateful `@effect/ui` component is split by concern, one file kind each. `Component.define` (or `Html.component`) makes a definition, and the definition types every other part, so each file is small and checked on its own.",
    table: {
      head: ["file", "holds", "built with", "named"],
      rows: [
        [
          "`x.schema.ts`",
          "props, model, message and events Schemas",
          "`Schema.Struct`, `UiSchema.TaggedEnum`",
          "`…Schema`"
        ],
        [
          "`x.define.ts`",
          "the definition, nothing else",
          "`Html.component({ name, props, model, message, events })`",
          "`XDef`"
        ],
        [
          "`x.update.ts`",
          "how the model changes, per message",
          "`XDef.update({ … })` or `XDef.update(tag, f)` slices",
          "`update`, `handle…`"
        ],
        ["`x.view.ts`", "the view and its fragments", "`XDef.view(f)`, `XDef.fragment(f)`", "`view`, `head`, Pascal"],
        ["`x.command.ts`", "the only place effects run", "`Command.make`, `Command.Service`", "PascalCase"],
        ["`x.subscription.ts`", "Router changes, timers, outside events", "`XDef.subscriptions(f)`", "`subscriptions`"],
        ["`x.route.ts`", "the feature's URLs", "`Route.make(path, { params, search })`, `Route.union`", "`…Route`"],
        ["`x.component.ts`", "the wiring: `XDef.make({ init, update, view, subscriptions, head })`", "", "PascalCase"]
      ]
    },
    points: [
      "Effects never run in `update` or `view`: they return Commands, which `$.run(...)` hands to the runtime. Commands are defined only in `*.command.ts`.",
      "`update`, `view` and `route` files are data modules (`pure-files`).",
      "A page with no state of its own is just a view: `x.route.ts` plus `x.view.ts` exporting `XPage(h, …)`.",
      "The names in the last column are checked by `function-names`. `*.component.ts` is declared where components live: `packages/components`, `packages/loom` and `apps/docs` (`component-files`)."
    ],
    examples: [
      RuleExample.make({
        title: "a Command in its own file",
        file: "packages/example/src/feature/copy/copy.command.ts",
        code: `
          import { Command } from "@effect/ui"
          import { Effect } from "effect"

          export const CopyText = Command.make("weft/Copy", { args: {} }, () => Effect.void)
        `
      }),
      RuleExample.make({
        title: "an update that runs a Command",
        file: "packages/example/src/feature/copy/copy.update.ts",
        code: `
          import { CopyText } from "./copy.command.ts"
          import { CopyDef } from "./copy.define.ts"

          export const update = CopyDef.update({ Pressed: ($) => $.run(CopyText.make({})) })
        `
      }),
      RuleExample.make({
        title: "a Command defined in an update",
        file: "packages/example/src/feature/copy/paste.update.ts",
        code: `
          import { Command } from "@effect/ui"
          import { Effect } from "effect"
          import { CopyDef } from "./copy.define.ts"

          const Paste = Command.make("weft/Paste", { args: {} }, () => Effect.void)
          export const update = CopyDef.update({ Pressed: ($) => $.run(Paste.make({})) })
        `,
        flags: CommandsInCommandFilesLint
      })
    ]
  }),
  fileKinds: [DefineFileKind, UpdateFileKind, ViewFileKind, CommandFileKind, SubscriptionFileKind, RouteFileKind],
  linting: [CommandsInCommandFilesLint]
})
