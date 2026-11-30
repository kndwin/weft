import { Router } from "@effect/ui"
import { LoomRoute } from "../route/route.route.ts"
import { AppDef } from "./app.define.ts"
import { AppMessageSchema } from "./app.schema.ts"

export const subscriptions = AppDef.subscriptions(({ model }) => [
  Router.subscription(LoomRoute, model.route, (route) => AppMessageSchema.ChangedRoute({ route }))
])
