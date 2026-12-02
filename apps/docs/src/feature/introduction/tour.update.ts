import { TourDef } from "./tour.define.ts"
import { TourEventsSchema } from "./tour.schema.ts"

export const update = TourDef.update({
  PickedFile: ($, { file }) => ({ ...$.model, file }),
  PickedTheme: ($, { theme }) => ({ ...$.model, theme }),
  PickedMode: ($, { mode }) => ({ ...$.model, mode }),
  PickedPlatform: ($, { platform }) =>
    $.evolve({ platformMenu: false }).emit(TourEventsSchema.PickedPlatform({ platform })),
  ChangedPlatformMenu: ($, { open }) => ({ ...$.model, platformMenu: open })
})
