import { Route } from "@effect/ui"
import {
  EngineSlugSchema,
  LoomSlugSchema,
  PlatformSlugSchema,
  SystemRouteSlugSchema
} from "../../platform/content/system.schema.ts"
import { ThemeSearchSchema } from "../../platform/theme/theme.schema.ts"

export const SystemRoute = Route.make("/system", { search: ThemeSearchSchema.fields })

export const SystemPageRoute = Route.make("/system/:id", {
  params: { id: SystemRouteSlugSchema },
  search: ThemeSearchSchema.fields
})

export const PlatformsRoute = Route.make("/platforms", { search: ThemeSearchSchema.fields })

export const PlatformPageRoute = Route.make("/platforms/:id", {
  params: { id: PlatformSlugSchema },
  search: ThemeSearchSchema.fields
})

export const EnginesRoute = Route.make("/engines", { search: ThemeSearchSchema.fields })

export const EnginePageRoute = Route.make("/engines/:id", {
  params: { id: EngineSlugSchema },
  search: ThemeSearchSchema.fields
})

export const LoomRoute = Route.make("/loom", { search: ThemeSearchSchema.fields })

export const LoomPageRoute = Route.make("/loom/:id", {
  params: { id: LoomSlugSchema },
  search: ThemeSearchSchema.fields
})
