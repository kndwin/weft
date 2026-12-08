import { Context, Match, type Schema } from "effect"
import { mapKeywordToPascalCase, type PascalCase } from "../keyword/keyword.pure.map.ts"
import { mapTokenKeyToCssVarName } from "./token.pure.map.ts"
import { GroupTypeId } from "./token.constant.ts"
import type { Key, Kind } from "./token.schema.ts"
declare const RefKind: unique symbol
export type Ref<K extends Kind = Kind, Expr extends string = string> = Expr & {
  readonly [RefKind]: K
}

export interface Meta<P extends string = string, K extends Kind = Kind, Keys extends Key = Key, Encoded = unknown> {
  readonly prefix: P
  readonly kind: K
  readonly keys: ReadonlyArray<Keys>

  readonly value: Schema.Codec<string, Encoded>
}

export interface TokenService<P extends string> {
  readonly "~weft/ds/TokenService": P
}

export type Group<P extends string, K extends Kind, Keys extends Key, Encoded> = (<const X extends Keys>(input: {
  readonly value: X
}) => Ref<K, `var(--${P}-${SafeKey<X>})`>) & {
  readonly [X in Keys as MemberName<X>]: Ref<K, `var(--${P}-${SafeKey<X>})`>
} & { readonly [GroupTypeId]: Meta<P, K, Keys, Encoded> } & Context.Key<
    TokenService<P>,
    { readonly [X in Keys]: Encoded }
  >

export type AnyGroup = { readonly [GroupTypeId]: Meta<string, Kind, any, any> } & Context.Key<any, any>

export type ServiceOf<G> = G extends Context.Key<infer I, any> ? I : never

export type KeyOf<G> = G extends { readonly [GroupTypeId]: Meta<any, any, infer Keys, any> } ? Keys : never

export type Input<G> = G extends { readonly [GroupTypeId]: Meta<any, any, infer Keys, infer E> }
  ? { readonly [X in Keys]: E }
  : never

export const composeTokenKind =
  <K extends Kind, Encoded>({ kind, value }: { readonly kind: K; readonly value: Schema.Codec<string, Encoded> }) =>
  <const P extends string, const Keys extends ReadonlyArray<Key>>(
    prefix: P,
    keys: Keys
  ): Group<P, K, Keys[number], Encoded> => {
    const refs: Record<string, string> = {}
    const group = Object.setPrototypeOf(
      (input: { readonly value: Key }) => refs[String(input.value)],
      Object.getPrototypeOf(Context.Service(`@weft/token/${prefix}`))
    )
    Object.defineProperty(group, "key", { value: `@weft/token/${prefix}` })
    for (const key of keys) {
      refs[String(key)] = `var(${mapTokenKeyToCssVarName({ prefix, key })})`
      Object.defineProperty(group, getMemberName({ key }), { value: refs[String(key)], enumerable: true })
    }
    Object.defineProperty(group, GroupTypeId, { value: { prefix, kind, keys, value } })
    return group
  }

type MemberName<X extends Key> = X extends number ? X : X extends `${number}` ? X : PascalCase<`${X}`>

const getMemberName = ({ key }: { readonly key: Key }) =>
  Match.value(String(key)).pipe(
    Match.when(
      (name: string) => /^[0-9]/.test(name),
      (name) => name
    ),
    Match.orElse((name) => mapKeywordToPascalCase({ value: name }))
  )

type SafeKey<K extends Key> = `${K}` extends `${infer A}.${infer B}` ? `${A}_${SafeKey<B>}` : `${K}`
