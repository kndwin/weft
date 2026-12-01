import type * as UiNative from "@effect/ui-native/Native"
import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getNativeStyles } from "@weft/engine-native/styles"
import { Match } from "effect"
import { CenterNativeRecipe } from "./center.component.recipe.native.ts"
import { SectionNativeRecipe } from "./section.component.recipe.native.ts"
import { SectionNative } from "./section-native.component.ts"

export const CenterNative = <Msg>(
  h: UiNative.H<Msg>,
  look: Look,
  options: Recipe.Props<typeof CenterNativeRecipe> & {
    readonly items?: ReadonlyArray<string> | undefined
    readonly frame?: Recipe.Props<typeof SectionNativeRecipe>["surface"]
    readonly children?: ReadonlyArray<UiNative.NoTextInput<Msg, unknown>> | undefined
  }
) => {
  const { root } = getNativeStyles({ recipe: CenterNativeRecipe, ...look, props: options })
  const center = h.view
    .style(root.view as UiNative.ViewStyle)
    .children(
      ...(options.items ?? []).map((label) => SectionNative(h, look, { surface: "card", pad: "4", items: [label] })),
      ...(options.children ?? [])
    )
  return Match.value(options.frame).pipe(
    Match.when(undefined, () => center),
    Match.orElse((surface) =>
      h.view
        .style({
          ...(getNativeStyles({ recipe: SectionNativeRecipe, ...look, props: { surface, pad: "6" } }).root
            .view as UiNative.ViewStyle),
          alignSelf: "stretch"
        })
        .children(center)
    )
  )
}
