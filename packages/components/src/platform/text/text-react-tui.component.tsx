import type * as Recipe from "@weft/design-system/recipe"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiText } from "../opentui-react/opentui-react.component.tsx"
import { TextTuiRecipe } from "./text.component.recipe.tui.ts"

export type TextReactTuiOptions = Recipe.Props<typeof TextTuiRecipe> & { readonly children: string }

export const TextReactTui = ({ look, ...options }: TextReactTuiOptions & { readonly look: Look }) => {
  const { root } = getTuiStyles({ recipe: TextTuiRecipe, ...look, props: options })
  return (
    <TuiText style={root.text}>
      {Match.value(root.uppercase).pipe(
        Match.when(true, () => options.children.toUpperCase()),
        Match.orElse(() => options.children)
      )}
    </TuiText>
  )
}
