import type * as Recipe from "@weft/design-system/recipe"
import { isRecipeDefinition } from "@weft/design-system/recipe-predicate"
import type { Theme } from "@weft/design-system/theme"
import { Array, Match, Predicate, Record, Result } from "effect"
import type { Output, Recipe as CssRecipe, StyleRule } from "../../platform/rules/rules.schema.ts"
import { Target as Web } from "../../platform/web/web.constant.ts"
import type { ComposeOutputInput, GetThemeSelectorInput } from "./adapter.schema.ts"
import { mapSlotRuleToSelectors } from "./selector.pure.map.ts"
import { mapDeclToCss } from "./style-value.pure.map.ts"

const isTheme = ({ value }: { readonly value: unknown }): boolean =>
  Predicate.isObject(value) && (value as { "~weft"?: unknown })["~weft"] === "Theme"

const getRule = ({
  rule,
  partStates
}: {
  readonly rule: unknown
  readonly partStates: Readonly<Record<string, string>>
}): StyleRule => {
  const { decl, selectors, media } = mapSlotRuleToSelectors({ rule: rule as never, partStates })
  const css = (decl: Readonly<Record<string, unknown>>) => mapDeclToCss({ decl }) as StyleRule
  return {
    ...css(decl),
    ...Match.value(Record.isEmptyRecord(selectors)).pipe(
      Match.when(true, () => ({})),
      Match.orElse(() => ({ selectors: Record.map(selectors, css) }))
    ),
    ...Match.value(Record.isEmptyRecord(media)).pipe(
      Match.when(true, () => ({})),
      Match.orElse(() => ({ "@media": Record.map(media, css) }))
    )
  }
}

const getRecipe = ({
  exportName,
  def,
  slot
}: {
  readonly exportName: string
  readonly def: Recipe.Definition
  readonly slot: string
}): CssRecipe => {
  const states = def.kit.parts[slot]?.states ?? {}
  return {
    kind: "recipe",
    debugId: `${exportName.replace(/(Base|Web)?Recipe$/, "")}_${slot}`,
    base: getRule({ rule: def.base[slot], partStates: states }),
    variants: Record.map(def.variants, (v) =>
      Record.fromEntries(
        Array.map(v.values, (value) => [
          value,
          getRule({ rule: (v.styles as Record<string, any>)[value]?.[slot], partStates: states })
        ])
      )
    ),
    defaultVariants: Record.filterMap(def.variants, (v) =>
      Match.value(v.default === undefined).pipe(
        Match.when(true, () => Result.failVoid),
        Match.orElse(() => Result.succeed(String(v.default)))
      )
    ),
    compoundVariants: Array.flatMap(def.compound, (c) =>
      Match.value(c[slot]).pipe(
        Match.when(undefined, () => []),
        Match.orElse((rule) => [{ variants: c.when, style: getRule({ rule, partStates: states }) }])
      )
    )
  }
}

const getRecipeOutput = ({
  exportName,
  def
}: {
  readonly exportName: string
  readonly def: Recipe.Definition
}): Output => ({
  recipes: Record.fromEntries(Array.map(def.slots, (slot) => [slot, getRecipe({ exportName, def, slot })])),
  recipesAt: "slots",
  runtime: {
    kit: def.kit.name,
    variants: Record.map(def.variants, (v) => ({ values: v.values, default: v.default }))
  }
})

export const getThemeSelector = ({ name, isDefault, mode }: GetThemeSelectorInput): string => {
  const self = `[data-theme="${name}"]${Match.value(mode).pipe(
    Match.when(undefined, () => ""),
    Match.orElse((m) => `[data-mode="${m}"]`)
  )}`
  return Match.value(isDefault).pipe(
    Match.when(
      true,
      () =>
        `${Match.value(mode).pipe(
          Match.when(undefined, () => ":root"),
          Match.orElse((m) => `:root[data-mode="${m}"]`)
        )}, ${self}`
    ),
    Match.orElse(() => self)
  )
}

const getPortableRecipes = ({ recipes }: { readonly recipes: ReadonlyArray<unknown> }) =>
  recipes
    .filter((recipe) => isRecipeDefinition({ value: recipe }) && (recipe as Recipe.Definition).target !== Web.name)
    .map((recipe) => {
      const { replaces: _replaces, ...rest } = recipe as Recipe.Definition
      return rest
    })

const getThemeOutput = ({ recipes, ...theme }: Theme): Output => ({
  runtime: { ...theme, recipes: getPortableRecipes({ recipes: recipes ?? [] }) },
  globals: [
    {
      kind: "global",
      selector: getThemeSelector({ name: theme.name, isDefault: theme.default }),
      vars: theme.vars.base
    },
    ...Record.toEntries(theme.vars.modes as Readonly<Record<string, Readonly<Record<string, string>>>>).map(
      ([mode, vars]) => ({
        kind: "global" as const,
        selector: getThemeSelector({ name: theme.name, isDefault: theme.default, mode }),
        vars
      })
    )
  ]
})

export const composeOutput = ({ value, exportName }: ComposeOutputInput): Output | undefined => {
  if (isRecipeDefinition({ value })) {
    const def = value as Recipe.Definition
    if (def.target !== undefined && def.target !== Web.name) {
      return undefined
    }
    return getRecipeOutput({ exportName, def })
  }
  if (isTheme({ value })) {
    return getThemeOutput(value as Theme)
  }
  return undefined
}
