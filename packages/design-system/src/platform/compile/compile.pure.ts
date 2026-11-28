import type { Output, Recipe, StyleRule } from "@weft/css-engine/rules"
import { Array, Match, Predicate, Record, Result } from "effect"
import type { Definition } from "../../feature/style/style.make.ts"
import { mapSlotRuleToSelectors } from "../../feature/style/style.pure.map.ts"
import { isStyleDefinition } from "../../feature/style/style.pure.predicate.ts"
import { mapDeclToCss } from "../../feature/style/style-value.pure.map.ts"
import type { Theme } from "../../feature/theme/theme.make.ts"
import type { ComposeOutputInput } from "./compile.schema.ts"
import { Target as Web } from "./web.constant.ts"

const isTheme = (u: unknown): u is Theme => Predicate.isObject(u) && (u as { "~weft"?: unknown })["~weft"] === "Theme"

const toRule = (rule: unknown, partStates: Readonly<Record<string, string>>): StyleRule => {
  const { decl, selectors, media } = mapSlotRuleToSelectors({ rule: rule as never, partStates })
  const css = (d: unknown) => mapDeclToCss({ decl: d as Readonly<Record<string, unknown>> }) as StyleRule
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

const recipeOf = (exportName: string, def: Definition, slot: string): Recipe => {
  const states = def.kit.parts[slot]?.states ?? {}
  return {
    kind: "recipe",
    debugId: `${Match.value(def.target).pipe(
      Match.when(undefined, () => exportName.replace(/Style$/, "")),
      Match.orElse(() => def.kit.name)
    )}_${slot}`,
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

const styleOutput = (exportName: string, def: Definition): Output => ({
  recipes: Record.fromEntries(Array.map(def.slots, (slot) => [slot, recipeOf(exportName, def, slot)])),
  recipesAt: "slots",
  runtime: {
    kit: def.kit.name,
    variants: Record.map(def.variants, (v) => ({ values: v.values, default: v.default }))
  }
})

export const composeOutput = ({ value, exportName }: ComposeOutputInput): Output | undefined => {
  if (isStyleDefinition({ value })) {
    const def = value as Definition
    if (def.target !== undefined && def.target !== Web.name) return undefined
    return styleOutput(exportName, def)
  }
  if (isTheme(value)) {
    return {
      runtime: value as unknown as Record<string, unknown>,
      globals: Array.map(value.rules, (r) => ({ kind: "global", ...r }))
    }
  }
  return undefined
}
