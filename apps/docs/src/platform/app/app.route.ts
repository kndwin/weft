import { Route } from "@effect/ui"
import { Option, Schema } from "effect"
import { GetStartedRoute } from "../../feature/get-started/get-started.route.ts"
import { ComponentDocsRoute } from "../../feature/component-docs/component-docs.route.ts"
import { IntroductionRoute } from "../../feature/introduction/introduction.route.ts"
import { ThemingRoute } from "../../feature/theming/theming.route.ts"
import { TemplatesRoute } from "../../feature/templates/templates.route.ts"
import { LlmsRoute } from "../../feature/llms/llms.route.ts"
import { TokensRoute } from "../../feature/tokens/tokens.route.ts"
import {
  EnginePageRoute,
  EnginesRoute,
  LoomPageRoute,
  LoomRoute,
  PlatformPageRoute,
  PlatformsRoute,
  SystemPageRoute,
  SystemRoute
} from "../../feature/system/system.route.ts"
import { ThemeSearchSchema } from "../theme/theme.schema.ts"

const defaultSearch = Schema.decodeUnknownSync(ThemeSearchSchema)({})

const getSearch = (search: unknown) =>
  Option.getOrElse(Schema.decodeUnknownOption(ThemeSearchSchema)(search), () => defaultSearch)

export const AppRoute = Route.union(
  {
    Introduction: IntroductionRoute,
    GetStarted: GetStartedRoute,
    Theming: ThemingRoute,
    Tokens: TokensRoute,
    Llms: LlmsRoute,
    Component: ComponentDocsRoute,
    Template: TemplatesRoute,
    Platforms: PlatformsRoute,
    PlatformPage: PlatformPageRoute,
    System: SystemRoute,
    SystemPage: SystemPageRoute,
    Engines: EnginesRoute,
    EnginePage: EnginePageRoute,
    Loom: LoomRoute,
    LoomPage: LoomPageRoute,
    NotFound: Route.make("/*", { search: ThemeSearchSchema.fields })
  },
  Route.redirect("/get-started", (_params, search) => ({ _tag: "GetStarted", params: {}, search: getSearch(search) })),
  Route.redirect("/theming", (_params, search) => ({ _tag: "Theming", params: {}, search: getSearch(search) })),
  Route.redirect("/tokens", (_params, search) => ({ _tag: "Tokens", params: {}, search: getSearch(search) })),
  Route.redirect("/llms", (_params, search) => ({ _tag: "Llms", params: {}, search: getSearch(search) }))
)
export type AppRoute = typeof AppRoute.Type
