import { Command, Router } from "@effect/ui"
import { Match } from "effect"
import { composePatch } from "../../feature/controls/controls.pure.ts"
import { getSteppedAt } from "../../feature/timeline/timeline.pure.ts"
import { LoomRoute } from "../route/route.route.ts"
import { AppDef } from "./app.define.ts"
import { getLook, getSelected } from "./app.pure.ts"

export const update = AppDef.update({
  ChangedRoute: ($, { route }) => {
    const was = getSelected({ looms: $.props.looms, route: $.model.route })
    const now = getSelected({ looms: $.props.looms, route })
    return Match.value(was.title === now.title && was.scenario === now.scenario && was.renderer === now.renderer).pipe(
      Match.when(true, () => ({ ...$.model, route })),
      Match.orElse(() => ({ ...$.model, route, clips: [], at: null, run: $.model.run + 1 }))
    )
  },
  PressedScenario: ($, { selected }) =>
    Match.value(
      selected.title === $.model.route.search.story &&
        selected.scenario === $.model.route.search.scenario &&
        selected.renderer === $.model.route.search.renderer
    ).pipe(
      Match.when(true, () => ({ ...$.model, clips: [], at: null, run: $.model.run + 1 })),
      Match.orElse(() =>
        $.run(
          Router.patchSearch(
            LoomRoute,
            $.model.route,
            { story: selected.title, scenario: selected.scenario, renderer: selected.renderer, follow: "off" },
            { history: "push" }
          ).pipe(Command.asNoop)
        )
      )
    ),
  PressedRenderer: ($, { renderer }) => {
    const selected = getSelected({ looms: $.props.looms, route: $.model.route })
    return $.run(
      Router.patchSearch(
        LoomRoute,
        $.model.route,
        { story: selected.title, scenario: selected.scenario, renderer, follow: "off" },
        { history: "push" }
      ).pipe(Command.asNoop)
    )
  },
  PressedFollow: ($) =>
    $.run(
      Router.patchSearch(LoomRoute, $.model.route, {
        follow: Match.value($.model.route.search.follow).pipe(
          Match.when("off", () => "sketches" as const),
          Match.orElse(() => "off" as const)
        )
      }).pipe(Command.asNoop)
    ),
  PressedRun: ($) => ({ ...$.model, clips: [], at: null, run: $.model.run + 1 }),
  PressedStep: ($, { direction }) => ({
    ...$.model,
    at: Match.value(direction).pipe(
      Match.when("end", () => null),
      Match.orElse(() => getSteppedAt({ clips: $.model.clips, at: $.model.at, direction }))
    )
  }),
  Scrubbed: ($, { at }) => ({ ...$.model, at }),
  PressedMode: ($) =>
    $.run(
      Router.patchSearch(LoomRoute, $.model.route, {
        mode: Match.value(getLook({ themes: $.props.themes, theme: $.props.theme, route: $.model.route }).mode).pipe(
          Match.when("light", () => "dark" as const),
          Match.orElse(() => "light" as const)
        )
      }).pipe(Command.asNoop)
    ),
  PressedTheme: ($, { theme }) => $.run(Router.patchSearch(LoomRoute, $.model.route, { theme }).pipe(Command.asNoop)),
  EditedArg: ($, { name, kind, value }) => ({
    ...$.model,
    at: null,
    edit: { count: $.model.edit.count + 1, patch: composePatch({ name, kind, value }) }
  }),
  Recorded: ($, { clips, args, from }) => ({ ...$.model, clips, args, from })
})
