import { Match, Schema } from "effect"
import { ComponentIdSchema } from "../content/component.schema.ts"
import { pages } from "../content/content.constant.ts"
import { TemplateIdSchema } from "../content/template.schema.ts"
import type { Page } from "../content/content.schema.ts"
import { AppRoute } from "./app.route.ts"
import type { Area, EngineSlug, SystemSlug } from "../content/system.schema.ts"
import {
  EngineSectionSchema,
  EngineSlugSchema,
  SystemSectionSchema,
  SystemSlugSchema
} from "../content/system.schema.ts"
import type { GetPageAreaInput, GetPageInput, GetPageRouteInput } from "./app.schema.ts"

export const getPage = ({ route }: GetPageInput): Page | undefined =>
  pages.find(
    (page) =>
      page.id ===
      AppRoute.match(route, {
        Introduction: () => "introduction",
        GetStarted: () => "get-started",
        Theming: () => "theming",
        Llms: () => "llms",
        Component: ({ params }) => params.id,
        Template: ({ params }) => params.id,
        System: () => "system",
        SystemPage: ({ params }) => `system-${params.id}`,
        Engines: () => "engines",
        EnginePage: ({ params }) => `engines-${params.id}`,
        NotFound: () => ""
      })
  )

export const getPageRoute = ({ id, route }: GetPageRouteInput): AppRoute => {
  const search = route.search
  return Match.value(id).pipe(
    Match.when("introduction", () => AppRoute.Introduction({ search })),
    Match.when("get-started", () => AppRoute.GetStarted({ search })),
    Match.when("theming", () => AppRoute.Theming({ search })),
    Match.when("llms", () => AppRoute.Llms({ search })),
    Match.when("system", () => AppRoute.System({ search })),
    Match.when(
      (pageId: string) => pageId.startsWith("system-") && Schema.is(SystemSlugSchema)(pageId.slice("system-".length)),
      (pageId) => AppRoute.SystemPage({ params: { id: pageId.slice("system-".length) as SystemSlug }, search })
    ),
    Match.when("engines", () => AppRoute.Engines({ search })),
    Match.when(
      (pageId: string) => pageId.startsWith("engines-") && Schema.is(EngineSlugSchema)(pageId.slice("engines-".length)),
      (pageId) => AppRoute.EnginePage({ params: { id: pageId.slice("engines-".length) as EngineSlug }, search })
    ),
    Match.when(Schema.is(ComponentIdSchema), (componentId) =>
      AppRoute.Component({ params: { id: componentId }, search })
    ),
    Match.when(Schema.is(TemplateIdSchema), (templateId) => AppRoute.Template({ params: { id: templateId }, search })),
    Match.orElse(() => AppRoute.Introduction({ search }))
  )
}

export const getPageArea = ({ page }: GetPageAreaInput): Area =>
  Match.value(page?.section).pipe(
    Match.when("Templates", () => "Templates" as const),
    Match.when(Schema.is(SystemSectionSchema), () => "System" as const),
    Match.when(Schema.is(EngineSectionSchema), () => "Engines" as const),
    Match.orElse(() => "Components" as const)
  )
