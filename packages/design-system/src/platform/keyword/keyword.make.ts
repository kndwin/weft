import { mapKeywordToPascalCase, type PascalCase } from "./keyword.pure.map.ts"

type KeywordSchema<V extends string, A> = {
  readonly fields: { readonly value: { readonly literals: ReadonlyArray<V> } }
  readonly make: (input: { readonly value: V }) => A
}

export type Keywords<V extends string, A> = { readonly [X in V as PascalCase<X>]: A }

export const make = <const V extends string, A>(schema: KeywordSchema<V, A>): Keywords<V, A> =>
  Object.fromEntries(
    schema.fields.value.literals.map((value) => [mapKeywordToPascalCase({ value }), schema.make({ value })])
  ) as Keywords<V, A>
