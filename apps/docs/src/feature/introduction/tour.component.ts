import type { Html } from "@effect/ui/html"
import type { Child } from "@effect/ui/View"
import { TourDef } from "./tour.define.ts"
import type { TourProps } from "./tour.schema.ts"
import { initialTour } from "./tour.constant.ts"
import { update } from "./tour.update.ts"
import { view } from "./tour.view.ts"

const TourImpl = TourDef.make({ init: () => initialTour, update, view })

export const Tour = <Msg>(h: Html.H<Msg>, props: TourProps): Child<Msg> =>
  TourImpl(h, { key: `tour-${props.renderer}`, props }) as Child<Msg>
