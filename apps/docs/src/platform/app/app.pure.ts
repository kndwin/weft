import { Match, Schema } from "effect"
import { ComponentIdSchema } from "../content/component.schema.ts"
import { pages } from "../content/content.constant.ts"
import { TemplateIdSchema } from "../content/template.schema.ts"
import type { Page } from "../content/content.schema.ts"
import { AppRoute } from "./app.route.ts"
import type {
  Area,
  EngineSlug,
  LegacySystemSlug,
  LoomSlug,
  PlatformSlug,
  SystemSlug
} from "../content/system.schema.ts"
import {
  LegacySystemSlugSchema,
  LoomSlugSchema,
  PlatformSlugSchema,
  SystemSlugSchema
} from "../content/system.schema.ts"
import type { GetPageAreaInput, GetPageInput, GetPageRouteInput } from "./app.schema.ts"

const getLegacySystemId = ({ slug }: { readonly slug: LegacySystemSlug }) =>
  Match.value(slug).pipe(
    Match.when("values", () => "tokens"),
    Match.when("composition", () => "system"),
    Match.when("parts", () => "system-recipes"),
    Match.when("loom", () => "loom"),
    Match.orElse(() => "platforms")
  )

const getEngineId = ({ slug }: { readonly slug: EngineSlug }) =>
  Match.value(slug).pipe(
    Match.when("html-css", () => "platforms-web"),
    Match.when("html-css-adapters", () => "platforms-web-adapters"),
    Match.when(
      (id: EngineSlug) => id.startsWith("html-css-"),
      () => "platforms-web-build"
    ),
    Match.when(
      (id: EngineSlug) => id.startsWith("tui"),
      () => "platforms-terminal"
    ),
    Match.orElse(() => "platforms-native")
  )

export const getPageId = ({ route }: GetPageInput): string =>
  AppRoute.match(route, {
    Introduction: () => "introduction",
    GetStarted: () => "get-started",
    Theming: () => "theming",
    Tokens: () => "tokens",
    Llms: () => "llms",
    Component: ({ params }) => params.id,
    Template: ({ params }) => params.id,
    Platforms: () => "platforms",
    PlatformPage: ({ params }) => `platforms-${params.id}`,
    System: () => "system",
    SystemPage: ({ params }) =>
      Match.value(params.id).pipe(
        Match.when(Schema.is(LegacySystemSlugSchema), (slug) => getLegacySystemId({ slug })),
        Match.orElse((id) => `system-${id}`)
      ),
    Engines: () => "platforms",
    EnginePage: ({ params }) => getEngineId({ slug: params.id }),
    Loom: () => "loom",
    LoomPage: ({ params }) => `loom-${params.id}`,
    NotFound: () => ""
  })

export const getPage = ({ route }: GetPageInput): Page | undefined =>
  pages.find((page) => page.id === getPageId({ route }))

export const getPageRoute = ({ id, route }: GetPageRouteInput): AppRoute => {
  const search = route.search
  return Match.value(id).pipe(
    Match.when("introduction", () => AppRoute.Introduction({ search })),
    Match.when("get-started", () => AppRoute.GetStarted({ search })),
    Match.when("theming", () => AppRoute.Theming({ search })),
    Match.when("tokens", () => AppRoute.Tokens({ search })),
    Match.when("llms", () => AppRoute.Llms({ search })),
    Match.when("system", () => AppRoute.System({ search })),
    Match.when(
      (pageId: string) => pageId.startsWith("system-") && Schema.is(SystemSlugSchema)(pageId.slice("system-".length)),
      (pageId) => AppRoute.SystemPage({ params: { id: pageId.slice("system-".length) as SystemSlug }, search })
    ),
    Match.when("loom", () => AppRoute.Loom({ search })),
    Match.when(
      (pageId: string) => pageId.startsWith("loom-") && Schema.is(LoomSlugSchema)(pageId.slice("loom-".length)),
      (pageId) => AppRoute.LoomPage({ params: { id: pageId.slice("loom-".length) as LoomSlug }, search })
    ),
    Match.when("platforms", () => AppRoute.Platforms({ search })),
    Match.when(
      (pageId: string) =>
        pageId.startsWith("platforms-") && Schema.is(PlatformSlugSchema)(pageId.slice("platforms-".length)),
      (pageId) => AppRoute.PlatformPage({ params: { id: pageId.slice("platforms-".length) as PlatformSlug }, search })
    ),
    Match.when(Schema.is(ComponentIdSchema), (componentId) =>
      AppRoute.Component({ params: { id: componentId }, search })
    ),
    Match.when(Schema.is(TemplateIdSchema), (templateId) => AppRoute.Template({ params: { id: templateId }, search })),
    Match.orElse(() => AppRoute.Introduction({ search }))
  )
}

export const getCanonicalRoute = ({ route }: GetPageInput): AppRoute | undefined => {
  const id = getPageId({ route })
  const canonical = getPageRoute({ id, route })
  return Match.value(pages.some((page) => page.id === id) && AppRoute.print(canonical) !== AppRoute.print(route)).pipe(
    Match.when(true, () => canonical),
    Match.orElse(() => undefined)
  )
}

export const getPageArea = ({ page }: GetPageAreaInput): Area => page?.area ?? "Guide"
