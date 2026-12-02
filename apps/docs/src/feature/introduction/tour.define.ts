import { Html } from "@effect/ui/html"
import { TourEventsSchema, TourMessageSchema, TourModelSchema, TourPropsSchema } from "./tour.schema.ts"

export const TourDef = Html.component({
  name: "Tour",
  props: TourPropsSchema,
  model: TourModelSchema,
  message: TourMessageSchema,
  events: TourEventsSchema
})
