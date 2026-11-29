import { Route } from "@effect/ui"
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
  PlatformPageRoute,
  PlatformsRoute,
  SystemPageRoute,
  SystemRoute
} from "../../feature/system/system.route.ts"
import { ThemeSearchSchema } from "../theme/theme.schema.ts"

export const AppRoute = Route.union({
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
  NotFound: Route.make("/*", { search: ThemeSearchSchema.fields })
})
export type AppRoute = typeof AppRoute.Type
