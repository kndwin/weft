import { Record } from "effect"
import type { Descriptor, PartName, StateName } from "../../platform/kit/kit.make.ts"
import type { EngineTarget, ExtensionsOf, StatesOf } from "../../platform/target/engine-target.make.ts"
import type { Variant } from "../../platform/variant/variant.make.ts"
import type { SlotRule, TargetSlotRule } from "../../platform/style/rule.constant.ts"

export type SlotStyles<K, Extra extends string = never> = {
  readonly [S in PartName<K> | Extra]?: SlotRule<StateName<K, S & string>>
}

export interface Recipe<Name extends string, Slot extends string, P, K = Descriptor> {
  readonly "~props"?: P
  readonly "~kit"?: K
  readonly kit: Name

  readonly slots: { readonly [S in Slot]: (props?: Readonly<Record<string, unknown>>) => string }
  readonly variants: Readonly<Record<string, { readonly values: ReadonlyArray<string>; readonly default: unknown }>>
}

export type Props<R> = R extends Recipe<any, any, infer P> ? P : never

export interface Definition {
  readonly "~weft": "Recipe"
  readonly kit: Descriptor
  readonly slots: ReadonlyArray<string>
  readonly base: Readonly<Record<string, SlotRule<string> | undefined>>
  readonly variants: Readonly<Record<string, Variant<any, any>>>
  readonly compound: ReadonlyArray<
    { readonly when: Readonly<Record<string, unknown>> } & Readonly<Record<string, unknown>>
  >
  readonly target?: string
  readonly theme?: string
  readonly replaces?: Definition
}

export const make =
  <K extends Descriptor, const E extends string = never>(kit: K, options?: { readonly extend?: ReadonlyArray<E> }) =>
  <V extends Readonly<Record<string, string | boolean>> = {}>(spec: {
    readonly base?: SlotStyles<K, E>
    readonly variants?: { readonly [N in keyof V]: Variant<V[N], SlotStyles<K, E>> }
    readonly compound?: ReadonlyArray<{ readonly when: NoInfer<{ readonly [N in keyof V]?: V[N] }> } & SlotStyles<K, E>>
  }): Recipe<K["name"], PartName<K> | E, { readonly [N in keyof V]?: V[N] | undefined }, K> => {
    const definition: Definition = {
      "~weft": "Recipe",
      kit,
      slots: [...Record.keys(kit.parts), ...(options?.extend ?? [])],
      base: (spec.base ?? {}) as Definition["base"],
      variants: (spec.variants ?? {}) as Definition["variants"],
      compound: (spec.compound ?? []) as Definition["compound"]
    }
    return definition as unknown as Recipe<
      K["name"],
      PartName<K> | E,
      { readonly [N in keyof V]?: V[N] | undefined },
      K
    >
  }

type TargetSlots<K, T> = {
  readonly [S in PartName<K>]?: TargetSlotRule<StateName<K, S> & StatesOf<T>, ExtensionsOf<T>>
}

type VariantKey<V> = `${Exclude<NonNullable<V>, false> & (string | boolean)}`

export interface OverrideSpec<K, P, T> {
  readonly base?: TargetSlots<K, T>
  readonly variants?: { readonly [N in keyof P]?: { readonly [X in VariantKey<P[N]>]?: TargetSlots<K, T> } }
  readonly compound?: ReadonlyArray<{ readonly when: { readonly [N in keyof P]?: P[N] } } & TargetSlots<K, T>>
}

type Rule = Readonly<Record<string, unknown>> & { readonly states?: Readonly<Record<string, Rule>> }

const mergeRule = (base: Rule | undefined, extra: Rule | undefined): Rule | undefined => {
  if (extra === undefined) {
    return base
  }
  if (base === undefined) {
    return extra
  }
  if (base.states === undefined && extra.states === undefined) {
    return { ...base, ...extra }
  }
  return { ...base, ...extra, states: Record.union(base.states ?? {}, extra.states ?? {}, (a, b) => ({ ...a, ...b })) }
}

const mergeSlots = (
  base: Readonly<Record<string, Rule | undefined>> | undefined,
  extra: Readonly<Record<string, Rule | undefined>> | undefined
): Readonly<Record<string, Rule | undefined>> => Record.union(base ?? {}, extra ?? {}, (a, b) => mergeRule(a, b))

const mergeVariant = (
  variant: Variant<any, any>,
  extra: Readonly<Record<string, any>> | undefined
): Variant<any, any> => ({
  ...variant,
  styles: Record.union(variant.styles as Readonly<Record<string, any>>, extra ?? {}, (a, b) => mergeSlots(a, b))
})

type Compound = Definition["compound"][number]

const sameWhen = (a: Compound, b: Compound) =>
  Record.keys(a.when).length === Record.keys(b.when).length &&
  Record.toEntries(a.when).every(([name, value]) => b.when[name] === value)

const mergeCompound = (base: Definition["compound"], extra: Definition["compound"]): Definition["compound"] => [
  ...base.map((c) => {
    const match = extra.find((e) => sameWhen(c, e))
    if (match === undefined) {
      return c
    }
    const { when: _when, ...slots } = match
    const { when, ...own } = c
    return { when, ...mergeSlots(own as never, slots as never) }
  }),
  ...extra.filter((e) => !base.some((c) => sameWhen(c, e)))
]

export const makeOverride =
  <Name extends string, Slot extends string, P, K, const T extends EngineTarget>(
    recipe: Recipe<Name, Slot, P, K>,
    target: T
  ) =>
  (spec: OverrideSpec<K, P, T>): Recipe<Name, Slot, P, K> => {
    const def = recipe as unknown as Definition
    const variants = (spec.variants ?? {}) as Readonly<Record<string, Readonly<Record<string, any>>>>
    const definition: Definition = {
      ...def,
      base: mergeSlots(def.base as never, spec.base as never) as Definition["base"],
      variants: Record.map(def.variants, (variant, name) => mergeVariant(variant, variants[name])),
      compound: mergeCompound(def.compound, (spec.compound ?? []) as Definition["compound"]),
      target: target.name
    }
    return definition as unknown as Recipe<Name, Slot, P, K>
  }

const replaceVariant = (
  variant: Variant<any, any>,
  styles: Readonly<Record<string, any>> | undefined
): Variant<any, any> => ({ ...variant, styles: styles ?? {} })

export const makeForTheme =
  <Name extends string, Slot extends string, P, K, const T extends EngineTarget>(
    recipe: Recipe<Name, Slot, P, K>,
    theme: string,
    target: T
  ) =>
  (spec: OverrideSpec<K, P, T>): Recipe<Name, Slot, P, K> => {
    const def = recipe as unknown as Definition
    const variants = (spec.variants ?? {}) as Readonly<Record<string, Readonly<Record<string, any>>>>
    const definition: Definition = {
      "~weft": "Recipe",
      kit: def.kit,
      slots: def.slots,
      base: (spec.base ?? {}) as Definition["base"],
      variants: Record.map(def.variants, (variant, name) => replaceVariant(variant, variants[name])),
      compound: (spec.compound ?? []) as Definition["compound"],
      target: target.name,
      theme,
      replaces: def
    }
    return definition as unknown as Recipe<Name, Slot, P, K>
  }
