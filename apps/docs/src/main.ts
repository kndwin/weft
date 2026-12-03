import "@weft/theme-shadcn"
import "@weft/theme-astryx"
import "@weft/theme-anthropic"
import "@weft/theme-linear"
import "@weft/theme-notion"
import "@weft/theme-posthog"
import "@weft/theme-whop"
import "@weft/theme-clay"
import "@weft/theme-hq"
import "@weft/theme-stripe"
import "@weft/theme-granola"
import "@weft/theme-lovable"
import "@weft/theme-mercury"
import "@weft/theme-ramp"
import "@weft/theme-grok"
import "@weft/theme-wispr-flow"
import { Router } from "effect/ui"
import { BrowserHost, BrowserRouter } from "effect/ui/html"
import { Effect, Layer, Match, Option, Schema } from "effect"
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

const initialSystem = Match.value(globalThis.matchMedia("(prefers-color-scheme: dark)").matches).pipe(
  Match.when(true, () => "dark" as const),
  Match.orElse(() => "light" as const)
)

BrowserHost.mount(
  App,
  Effect.map(Router.props(AppRoute), (props) => ({ ...props, initialSystem })),
  document.getElementById("root")!
).pipe(
  Layer.provide(BrowserRouter.layer({ routes: AppRoute })),
  Layer.provide(LoomEmbedLoader),
  Layer.launch,
  Effect.runFork
)
