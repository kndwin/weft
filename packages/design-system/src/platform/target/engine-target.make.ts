import type { Schema } from "effect"

export interface EngineTarget<Name extends string = string, Ext = unknown, State extends string = string> {
  readonly "~weft": "EngineTarget"
  readonly name: Name
  readonly extensions: Schema.Codec<Ext, unknown>
  readonly states: ReadonlyArray<State> | "all"
}

export type ExtensionsOf<T> = T extends EngineTarget<any, infer Ext, any> ? Ext : never

export type StatesOf<T> = T extends EngineTarget<any, any, infer State> ? State : never

export const make = <const Name extends string, Ext, const State extends string = string>(
  name: Name,
  options: { readonly extensions: Schema.Codec<Ext, any>; readonly states?: ReadonlyArray<State> }
): EngineTarget<Name, Ext, State> => ({
  "~weft": "EngineTarget",
  name,
  extensions: options.extensions as Schema.Codec<Ext, unknown>,
  states: options.states ?? "all"
})
