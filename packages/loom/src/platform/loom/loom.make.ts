import type { Html } from "@effect/ui/html"
import type { Content } from "@effect/ui/View"
import type { Args, ScenarioWithArgs } from "./loom.schema.ts"

export type Step = unknown

export type Scenario = ReadonlyArray<Step> | ScenarioWithArgs

export interface Loom<A extends Args = Args> {
  readonly "~weft": "Loom"
  readonly title: string
  readonly args: A
  readonly render: (h: Html.H<Args>, args: A) => Content<Args, any>
  readonly scenarios: Readonly<Record<string, Scenario>>
}

export const make = <const A extends Args>(loom: Omit<Loom<A>, "~weft">): Loom<A> => ({ "~weft": "Loom", ...loom })
