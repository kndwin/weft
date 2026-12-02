import { TourDef } from "./tour.define.ts"
import { initialTour } from "./tour.constant.ts"

export const update = TourDef.update({
  PickedStep: ($, { step }) => ({ ...$.model, step }),
  PickedTheme: ($, { theme }) => ({ ...$.model, theme }),
  PickedMode: ($, { mode }) => ({ ...$.model, mode }),
  Pressed: ($) => ({ ...$.model, presses: $.model.presses + 1 }),
  Restarted: () => initialTour
})
