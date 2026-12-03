import { Match, Record } from "effect"
import { mapStyleRuleToCssRules } from "../../platform/css/css.pure.map.ts"
import { getClassName } from "../../platform/hash/hash.pure.ts"
import type { CompiledRecipe, MapRecipeToCompiledRecipeInput } from "./recipe.schema.ts"

export const mapRecipeToCompiledRecipe = ({
  recipe,
  scope,
  debug,
  theme
}: MapRecipeToCompiledRecipeInput): CompiledRecipe => {
  const getSlotClassName = (key: string) => getClassName({ scope, debugId: recipe.debugId, key, debug })
  const selectorOf = (classes: ReadonlyArray<string>) =>
    Match.value(theme).pipe(
      Match.when(undefined, () => classes.map((cls) => `.${cls}`).join("")),
      Match.orElse((name) => `[data-theme="${name}"] ${classes.map((cls) => `.${cls}.${cls}.${cls}`).join("")}`)
    )
  const base = getSlotClassName("")
  const variants = Record.collect(recipe.variants, (variant, values) =>
    Record.collect(values, (v, style) => ({ variant, value: v, cls: getSlotClassName(`${variant}_${v}`), style }))
  )
  const variantClass = (variant: string, value: string) =>
    variants.flat().find((v) => v.variant === variant && v.value === value)?.cls ??
    getSlotClassName(`${variant}_${value}`)
  const compound = recipe.compoundVariants.map((c, i) => ({
    variants: Record.map(c.variants, String),
    className: getSlotClassName(`compound_${i}`),
    style: c.style
  }))
  const compoundSelector = (c: (typeof compound)[number]) =>
    Match.value(theme).pipe(
      Match.when(undefined, () => selectorOf([c.className])),
      Match.orElse(() => selectorOf(Record.collect(c.variants, (variant, value) => variantClass(variant, value))))
    )
  const reset = Match.value(theme).pipe(
    Match.when(undefined, () => []),
    Match.orElse(() => mapStyleRuleToCssRules({ selector: selectorOf([base]), style: { all: "unset" } }))
  )
  return {
    css: [
      ...reset,
      ...mapStyleRuleToCssRules({ selector: selectorOf([base]), style: recipe.base }),
      ...variants.flat().flatMap((v) => mapStyleRuleToCssRules({ selector: selectorOf([v.cls]), style: v.style })),
      ...compound.flatMap((c) => mapStyleRuleToCssRules({ selector: compoundSelector(c), style: c.style }))
    ],
    runtime: {
      base,
      variants: Record.fromEntries(
        variants.map((values) => [values[0]?.variant ?? "", Record.fromEntries(values.map((v) => [v.value, v.cls]))])
      ),
      defaults: recipe.defaultVariants,
      compound: compound.map(({ variants: vs, className: cls }) => ({ variants: vs, className: cls }))
    }
  }
}
