import { Command, Router } from "@effect/ui"
import { Match } from "effect"
import { initialChoices } from "../../feature/theme-builder/theme-builder.constant.ts"
import { getPageMarkdown } from "../markdown/markdown.pure.ts"
import { ClearCopiedPage, CopyPage } from "./app.command.ts"
import { AppDef } from "./app.define.ts"
import { getCanonicalRoute, getPage } from "./app.pure.ts"
import { AppRoute } from "./app.route.ts"
import { getMode, getOtherMode } from "../theme/theme.pure.ts"
import type { Mode } from "../theme/theme.schema.ts"

const getChosenMode = (mode: Mode, system: Mode) =>
  Match.value(mode === system).pipe(
    Match.when(true, () => undefined),
    Match.orElse(() => mode)
  )

export const update = AppDef.update({
  ChangedRoute: ($, { route }) =>
    Match.value(getCanonicalRoute({ route })).pipe(
      Match.when(undefined, () => $.evolve({ route, menu: false })),
      Match.orElse((canonical) =>
        $.evolve({ route: canonical, menu: false }).run(Router.replace(AppRoute, canonical).pipe(Command.asNoop))
      )
    ),
  ChangedSystemMode: ($, { mode }) => $.evolve({ system: mode }),
  PressedMode: ($) =>
    $.run(
      Router.patchSearch(AppRoute, $.model.route, {
        mode: getChosenMode(
          getOtherMode({ mode: getMode({ chosen: $.model.route.search.mode, system: $.model.system }) }),
          $.model.system
        )
      }).pipe(Command.asNoop)
    ),
  PickedMode: ($, { mode }) =>
    $.run(
      Router.patchSearch(AppRoute, $.model.route, { mode: getChosenMode(mode, $.model.system) }).pipe(Command.asNoop)
    ),
  PickedPlatform: ($, { platform }) =>
    $.evolve({ platformMenu: false }).run(
      Router.patchSearch(AppRoute, $.model.route, { platform }).pipe(Command.asNoop)
    ),
  PickedRenderer: ($, { renderer }) =>
    $.evolve({ rendererMenu: false }).run(
      Router.patchSearch(AppRoute, $.model.route, { renderer }).pipe(Command.asNoop)
    ),
  ChangedRendererMenu: ($, { open }) => $.evolve({ rendererMenu: open }),
  ChangedPlatformMenu: ($, { open }) => $.evolve({ platformMenu: open }),
  PickedTheme: ($, { theme }) =>
    $.evolve({ choices: initialChoices }).run(
      Router.patchSearch(AppRoute, $.model.route, { theme }).pipe(Command.asNoop)
    ),
  ToggledMenu: ($) => $.evolve({ menu: (menu) => !menu }),
  ChangedPanel: ($, { open }) => $.evolve({ panel: open }),
  Chose: ($, { choices }) => $.evolve({ choices }),
  PressedCopyPage: ($) =>
    Match.value(getPage({ route: $.model.route })).pipe(
      Match.when(undefined, () => $.model),
      Match.orElse((page) => $.run(CopyPage.make({ text: getPageMarkdown({ page }) })))
    ),
  CopiedPage: ($) => $.evolve({ copied: true }).run(ClearCopiedPage.make({})),
  CopyPageFailed: ($) => $.model,
  ClearedCopiedPage: ($) => $.evolve({ copied: false }),
  ResetChoices: ($) => $.evolve({ choices: { ...initialChoices, custom: true } })
})
