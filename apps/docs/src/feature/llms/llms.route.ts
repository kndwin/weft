import { Route } from "@effect/ui"
import { ThemeSearchSchema } from "../../platform/theme/theme.schema.ts"

export const LlmsRoute = Route.make("/guide/llms", { search: ThemeSearchSchema.fields })
