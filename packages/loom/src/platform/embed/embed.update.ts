import { Match } from "effect"
import { getSteppedAt } from "../../feature/timeline/timeline.pure.ts"
import { EmbedDef } from "./embed.define.ts"

export const update = EmbedDef.update({
  PressedScenario: ($, { scenario }) => ({ ...$.model, scenario, clips: [], at: null, run: $.model.run + 1 }),
  PressedRun: ($) => ({ ...$.model, clips: [], at: null, run: $.model.run + 1 }),
  PressedStep: ($, { direction }) => ({
    ...$.model,
    at: Match.value(direction).pipe(
      Match.when("end", () => null),
      Match.orElse(() => getSteppedAt({ clips: $.model.clips, at: $.model.at, direction }))
    )
  }),
  Scrubbed: ($, { at }) => ({ ...$.model, at }),
  Recorded: ($, { clips, args, from }) => ({ ...$.model, clips, args, from })
})
