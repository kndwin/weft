import type { Html } from "@effect/ui/html"
import type { Child } from "@effect/ui/View"
import type { Vars } from "../theme/theme.schema.ts"
import { PlatformsDef } from "./platforms.define.ts"
import { update } from "./platforms.update.ts"
import { view } from "./platforms.view.ts"

const PlatformsImpl = PlatformsDef.make({ init: () => "web" as const, update, view })

export const PlatformsBlock = <Msg>(h: Html.H<Msg>, key: string, vars: Vars): Child<Msg> =>
  PlatformsImpl(h, { key, props: { vars } }) as Child<Msg>
