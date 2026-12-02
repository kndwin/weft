import { Subscription } from "effect/ui"
import { Effect, Stream } from "effect"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { TourDef } from "./tour.define.ts"
import { TourMessageSchema } from "./tour.schema.ts"

const settle = (platform: Platform) =>
  Stream.fromEffect(Effect.sleep("1200 millis").pipe(Effect.as(TourMessageSchema.Settled({ platform }))))

export const subscriptions = TourDef.subscriptions(({ model, props }) => [
  model.settled !== props.platform && Subscription.make("tour-settle", props.platform, settle)
])
