import { TourDef } from "./tour.define.ts"

export const update = TourDef.update({
  PickedRecipe: ($, { recipe }) => ({ ...$.model, recipe }),
  PickedTheme: ($, { theme }) => ({ ...$.model, theme }),
  PickedMode: ($, { mode }) => ({ ...$.model, mode })
})
