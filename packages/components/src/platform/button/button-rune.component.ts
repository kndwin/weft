import type * as Rune from "@just-be/effect-rune"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getRuneStyles } from "@weft/engine-rune/styles"
import { Match, Struct } from "effect"
import type * as View from "effect/ui/View"
import { ButtonRuneRecipe } from "./button.component.recipe.rune.ts"

export type ButtonRuneOptions<Msg> = Recipe.Props<typeof ButtonRuneRecipe> & {
  readonly label: string
  readonly onPress?: Msg | undefined
  readonly disabled?: boolean
}

const variants = { primary: "submit", neutral: "neutral", danger: "danger", ghost: "ghost" } as const

export const ButtonRune = <Msg>(
  h: View.WithTags<Msg, unknown, Rune.Elements>,
  look: Look,
  options: ButtonRuneOptions<Msg>
) => {
  const { root } = getRuneStyles({
    recipe: ButtonRuneRecipe,
    ...look,
    props: options,
    states: { disabled: options.disabled === true }
  })
  const button = h.kit.button
    .prop("label", options.label)
    .prop("variant", variants[options.tone ?? "primary"])
    .prop(
      "size",
      Match.value(options.size).pipe(
        Match.when("1", () => "small" as const),
        Match.orElse(() => "regular" as const)
      )
    )
    .prop("disabled", options.disabled === true)
    .style(Struct.pick(root.style, ["w", "h", "minW", "maxW", "minH", "maxH", "grow", "shrink", "pressScale"]))
  return Match.value(options.onPress).pipe(
    Match.when(undefined, () => button),
    Match.orElse((message) => button.on("press", message))
  )
}
