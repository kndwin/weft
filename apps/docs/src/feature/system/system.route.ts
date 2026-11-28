import { Route } from "@effect/ui"
import { SystemSlugSchema } from "../../platform/content/system.schema.ts"
import { ThemeSearchSchema } from "../../platform/theme/theme.schema.ts"

export const SystemRoute = Route.make("/system", { search: ThemeSearchSchema.fields })

export const SystemPageRoute = Route.make("/system/:id", {
  params: { id: SystemSlugSchema },
  search: ThemeSearchSchema.fields
})
