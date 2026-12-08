import { Match, Predicate, Record } from "effect"
import type { Definition, Recipe } from "./recipe.make.ts"
import type { Declaration, GetSlotDeclarationsInput, GetThemeRecipeInput, Look, Vars } from "./recipe-resolve.schema.ts"

type Decl = Readonly<Record<string, unknown>>
type Rule = Decl & { readonly states?: Readonly<Record<string, Decl>>; readonly media?: unknown }

const getRuleDeclarations = ({
  rule,
  states
}: {
  readonly rule: Rule | undefined
  readonly states: Readonly<Record<string, boolean>>
}): ReadonlyArray<Declaration> => {
  if (rule === undefined) {
    return []
  }
  const { states: stateRules, media: _media, ...decl } = rule
  const active = Record.toEntries(stateRules ?? {}).filter(([state]) => states[state] === true)
  return [...Record.toEntries(decl), ...active.flatMap(([, stateDecl]) => Record.toEntries(stateDecl))]
}

const getSlotRules = ({
  definition,
  slot,
  props
}: {
  readonly definition: Definition
  readonly slot: string
  readonly props: Readonly<Record<string, unknown>>
}): ReadonlyArray<Rule | undefined> => {
  const variantRules = Record.toEntries(definition.variants).map(
    ([name, variant]) =>
      (variant.styles as Readonly<Record<string, Readonly<Record<string, Rule>> | undefined>>)[
        String(props[name] ?? variant.default)
      ]?.[slot]
  )
  const compoundRules = definition.compound
    .filter((compound) =>
      Record.toEntries(compound.when).every(
        ([name, value]) => String(props[name] ?? definition.variants[name]?.default) === String(value)
      )
    )
    .map((compound) => compound[slot] as Rule | undefined)
  return [definition.base[slot] as Rule | undefined, ...variantRules, ...compoundRules]
}

export const getSlotDeclarations = <Slot extends string, P>({
  recipe,
  props,
  states
}: GetSlotDeclarationsInput & {
  readonly recipe: Recipe<any, Slot, P, any>
  readonly props?: NoInfer<P>
}): { readonly [S in Slot]: ReadonlyArray<Declaration> } => {
  const definition = recipe as unknown as Definition
  const given: Readonly<Record<string, unknown>> = Object.fromEntries(Object.entries(props ?? {}))
  const active = states ?? {}
  return Record.fromEntries(
    definition.slots.map((slot) => [
      slot,
      getSlotRules({ definition, slot, props: given }).flatMap((rule) => getRuleDeclarations({ rule, states: active }))
    ])
  ) as unknown as { readonly [S in Slot]: ReadonlyArray<Declaration> }
}

export const getModeVars = ({ theme, mode }: Look): Vars => ({
  ...theme.vars.base,
  ...Match.value(mode).pipe(
    Match.when(undefined, () => ({})),
    Match.orElse((name) => theme.vars.modes[name] ?? {})
  )
})

const getRecipeKey = ({ value }: { readonly value: unknown }): string => {
  if (!Predicate.isObject(value)) {
    return ""
  }
  const { kit, target } = value as { readonly kit?: { readonly name?: unknown }; readonly target?: unknown }
  return `${String(kit?.name)}\u0000${String(target)}`
}

export const getThemeRecipe = <R>({ recipe, theme }: GetThemeRecipeInput & { readonly recipe: R }): R => {
  const key = getRecipeKey({ value: recipe })
  const found = (theme.recipes ?? []).find((candidate) => getRecipeKey({ value: candidate }) === key)
  return Match.value(found).pipe(
    Match.when(undefined, (): unknown => recipe),
    Match.orElse((replacement): unknown => replacement)
  ) as R
}
