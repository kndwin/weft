import type { ReactNode } from "react"
import type { Scenario } from "./loom.make.ts"
import type { Args } from "./loom.schema.ts"

export interface LoomReact<A extends Args = Args> {
  readonly "~weft": "LoomReact"
  readonly title: string
  readonly args: A
  readonly render: (args: A, update: (patch: Partial<A>) => void) => ReactNode
  readonly scenarios: Readonly<Record<string, Scenario>>
}

export const make = <A extends Args>(loom: Omit<LoomReact<A>, "~weft">): LoomReact<A> => ({
  "~weft": "LoomReact",
  ...loom
})
