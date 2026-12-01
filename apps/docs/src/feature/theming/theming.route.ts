import { Route } from "@effect/ui"
import { ThemeSearchSchema } from "../../platform/theme/theme.schema.ts"

export const ThemingRoute = Route.make("/guide/theming", { search: ThemeSearchSchema.fields })
