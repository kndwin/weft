import { Subscription } from "effect/ui"
import { Option, Stream } from "effect"
import { TourDef } from "./tour.define.ts"
import { type TourHandle, TourMessageSchema } from "./tour.schema.ts"

const getAt = (event: PointerEvent) =>
  Option.getOrElse(
    Option.map(Option.fromNullishOr(document.querySelector("[data-tour-row]")), (row) => {
      const box = row.getBoundingClientRect()
      return (event.clientX - box.left) / box.width
    }),
    () => 0
  )

const resizing = (_handle: TourHandle) =>
  Stream.merge(
    Stream.fromEventListener<PointerEvent>(window, "pointermove").pipe(
      Stream.map((event) => TourMessageSchema.Resized({ at: getAt(event) }))
    ),
    Stream.fromEventListener<PointerEvent>(window, "pointerup").pipe(Stream.map(() => TourMessageSchema.EndedResize()))
  )

export const subscriptions = TourDef.subscriptions(({ model }) => [
  model.resizing !== undefined && Subscription.make("tour-resize", model.resizing, resizing)
])
