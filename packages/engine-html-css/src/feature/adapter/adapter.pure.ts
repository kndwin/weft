import type * as Recipe from "@weft/design-system/recipe"
import { isRecipeDefinition } from "@weft/design-system/recipe-predicate"
import type { Theme } from "@weft/design-system/theme"
import { Array, Match, Predicate, Record, Result } from "effect"
import type { Output, Recipe as CssRecipe, StyleRule } from "../../platform/rules/rules.schema.ts"
import { Target as Web } from "../../platform/web/web.constant.ts"
import type { ComposeOutputInput, GetThemeSelectorInput } from "./adapter.schema.ts"
import { mapSlotRuleToSelectors } from "./selector.pure.map.ts"
import { mapDeclToCss } from "./style-value.pure.map.ts"

const isTheme = (u: unknown): u is Theme => Predicate.isObject(u) && (u as { "~weft"?: unknown })["~weft"] === "Theme"

const toRule = (rule: unknown, partStates: Readonly<Record<string, string>>): StyleRule => {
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

const recipeOf = (exportName: string, def: Recipe.Definition, slot: string): CssRecipe => {
  const states = def.kit.parts[slot]?.states ?? {}
  return {
    kind: "recipe",
    debugId: `${exportName.replace(/(Base|Web)?Recipe$/, "")}_${slot}`,
    base: toRule(def.base[slot], states),
    variants: Record.map(def.variants, (v) =>
      Record.fromEntries(
        Array.map(v.values, (value) => [value, toRule((v.styles as Record<string, any>)[value]?.[slot], states)])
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
        Match.orElse((rule) => [{ variants: c.when, style: toRule(rule, states) }])
      )
    )
  }
}

const recipeOutput = (exportName: string, def: Recipe.Definition): Output => ({
  recipes: Record.fromEntries(Array.map(def.slots, (slot) => [slot, recipeOf(exportName, def, slot)])),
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

const getPortableRecipes = (recipes: ReadonlyArray<unknown>) =>
  recipes
    .filter((recipe) => isRecipeDefinition({ value: recipe }) && (recipe as Recipe.Definition).target !== Web.name)
    .map((recipe) => {
      const { replaces: _replaces, ...rest } = recipe as Recipe.Definition
      return rest
    })

const themeOutput = ({ recipes, ...theme }: Theme): Output => ({
  runtime: { ...theme, recipes: getPortableRecipes(recipes ?? []) },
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
    return recipeOutput(exportName, def)
  }
  if (isTheme(value)) {
    return themeOutput(value)
  }
  return undefined
}
