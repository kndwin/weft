import { Match } from "effect"
import { TourDef } from "./tour.define.ts"
import { TourEventsSchema } from "./tour.schema.ts"

export const update = TourDef.update({
  PickedFile: ($, { file }) => ({ ...$.model, file }),
  ToggledFolder: ($, { path, open }) => ({
    ...$.model,
    collapsed: [...$.model.collapsed.filter((entry) => entry !== path), ...[path].filter(() => !open)]
  }),
  PickedPlatform: ($, { platform }) =>
    $.evolve({ platformMenu: false }).emit(TourEventsSchema.PickedPlatform({ platform })),
  ChangedPlatformMenu: ($, { open }) => ({ ...$.model, platformMenu: open }),
  StartedResize: ($, { handle }) => ({ ...$.model, resizing: handle }),
  Resized: ($, { at }) =>
    Match.value($.model.resizing).pipe(
      Match.when("files", () => {
        const pair = $.model.files + $.model.code
        const files = Math.min(Math.max(at, 0.12), pair - 0.2)
        return { ...$.model, files, code: pair - files }
      }),
      Match.when("code", () => ({
        ...$.model,
        code: Math.min(Math.max(at - $.model.files, 0.2), 1 - $.model.files - 0.2)
      })),
      Match.orElse(() => $.model)
    ),
  EndedResize: ($) => ({ ...$.model, resizing: undefined })
})
