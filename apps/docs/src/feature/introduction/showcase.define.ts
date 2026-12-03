import { Html } from "effect/ui/html"
import {
  ShowcaseEventsSchema,
  ShowcaseMessageSchema,
  ShowcaseModelSchema,
  ShowcasePropsSchema
} from "./showcase.schema.ts"

export const ShowcaseDef = Html.component({
  name: "Showcase",
  props: ShowcasePropsSchema,
  model: ShowcaseModelSchema,
  message: ShowcaseMessageSchema,
  events: ShowcaseEventsSchema
})
