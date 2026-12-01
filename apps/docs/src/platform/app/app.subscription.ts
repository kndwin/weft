import { Router, Subscription } from "@effect/ui"
import { Match, Stream } from "effect"
import { AppDef } from "./app.define.ts"
import { AppRoute } from "./app.route.ts"
import { AppMessageSchema } from "./app.schema.ts"

const getModeOf = (dark: boolean) =>
  Match.value(dark).pipe(
    Match.when(true, () => "dark" as const),
    Match.orElse(() => "light" as const)
  )

const systemModes = Stream.suspend(() =>
  Stream.fromEventListener<MediaQueryListEvent>(globalThis.matchMedia("(prefers-color-scheme: dark)"), "change")
).pipe(Stream.map((event) => AppMessageSchema.ChangedSystemMode({ mode: getModeOf(event.matches) })))

export const subscriptions = AppDef.subscriptions(({ model }) => [
  Router.subscription(AppRoute, model.route, (route) => AppMessageSchema.ChangedRoute({ route })),
  Subscription.make("system-mode", systemModes)
])
