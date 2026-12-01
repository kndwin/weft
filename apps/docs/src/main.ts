import "@weft/theme-shadcn"
import "@weft/theme-astryx"
import { Router } from "@effect/ui"
import { BrowserHost, BrowserRouter } from "@effect/ui/html"
import { Effect, Layer, Option, Schema } from "effect"
import { App } from "./platform/app/app.component.ts"
import { getCanonicalRoute } from "./platform/app/app.pure.ts"
import { AppRoute } from "./platform/app/app.route.ts"
import { LoomEmbedLoader } from "./platform/loom-embed/loom-embed.command.ts"

Option.map(
  Option.flatMap(
    Option.filter(AppRoute.parse(`${location.pathname}${location.search}`), Schema.is(AppRoute)),
    (route) => Option.fromNullishOr(getCanonicalRoute({ route }))
  ),
  (canonical) => history.replaceState(null, "", AppRoute.print(canonical))
)

BrowserHost.mount(App, Router.props(AppRoute), document.getElementById("root")!).pipe(
  Layer.provide(BrowserRouter.layer({ routes: AppRoute })),
  Layer.provide(LoomEmbedLoader),
  Layer.launch,
  Effect.runFork
)
