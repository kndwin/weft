import { TourDef } from "./tour.define.ts"
import { initialTour } from "./tour.constant.ts"
import { subscriptions } from "./tour.subscription.ts"
import { update } from "./tour.update.ts"
import { view } from "./tour.view.ts"

export const Tour = TourDef.make({
  init: ($) => ({ ...initialTour, settled: $.props.platform }),
  update,
  subscriptions,
  view
})
