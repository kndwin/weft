import { Route } from "@effect/ui"
import { LoomSearchSchema } from "./route.schema.ts"

export const LoomRoute = Route.union({ Loom: Route.make("/*", { search: LoomSearchSchema.fields }) })
export type LoomRoute = typeof LoomRoute.Type
