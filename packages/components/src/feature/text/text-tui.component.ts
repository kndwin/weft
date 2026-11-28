import type { OpenTui } from "@effect/ui-opentui"
import type * as Recipe from "@weft/design-system/Recipe"
import { getTuiStyles } from "@weft/engine-tui/Styles"
import type { Look } from "@weft/engine-tui/StylesSchema"
import { Match } from "effect"
import { TextTuiStyle } from "./text-tui.component.style.ts"

export type TextTuiOptions = Recipe.Props<typeof TextTuiStyle> & { readonly children: string }

export const TextTui = <Msg>(h: OpenTui.H<Msg>, look: Look, options: TextTuiOptions) => {
  const { root } = getTuiStyles({ recipe: TextTuiStyle, ...look, props: options })
  return h.text.style(root.text).children(
    Match.value(root.uppercase).pipe(
      Match.when(true, () => options.children.toUpperCase()),
      Match.orElse(() => options.children)
    )
  )
}
