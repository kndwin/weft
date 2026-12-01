import { Match, Record } from "effect"
import type { Definition, Recipe } from "./recipe.make.ts"
import type { Declaration, GetSlotDeclarationsInput, Look, Vars } from "./recipe-resolve.schema.ts"

type Decl = Readonly<Record<string, unknown>>
type Rule = Decl & { readonly states?: Readonly<Record<string, Decl>>; readonly media?: unknown }

const getRuleDeclarations = (
  rule: Rule | undefined,
  states: Readonly<Record<string, boolean>>
): ReadonlyArray<Declaration> => {
  if (rule === undefined) {
    return []
  }
  const { states: stateRules, media: _media, ...decl } = rule
  const active = Record.toEntries(stateRules ?? {}).filter(([state]) => states[state] === true)
  return [...Record.toEntries(decl), ...active.flatMap(([, stateDecl]) => Record.toEntries(stateDecl))]
}

const getSlotRules = (
  definition: Definition,
  slot: string,
  props: Readonly<Record<string, unknown>>
): ReadonlyArray<Rule | undefined> => {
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
      getSlotRules(definition, slot, given).flatMap((rule) => getRuleDeclarations(rule, active))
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
