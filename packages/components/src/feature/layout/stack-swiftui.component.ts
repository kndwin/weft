import type * as Recipe from "@weft/design-system/recipe"
import type { Look } from "@weft/design-system/resolve-schema"
import { getSwiftUIStyles } from "@weft/engine-swiftui/styles"
import { Match } from "effect"
import type * as SwiftUI from "effect-swiftui"
import type * as View from "effect/ui/View"
import { StackItemSwiftUIRecipe, StackSwiftUIRecipe } from "./stack.component.recipe.swiftui.ts"

export type StackSwiftUIOptions<Msg> = Omit<Recipe.Props<typeof StackSwiftUIRecipe>, "direction"> & {
  readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
}

export const StackSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: Recipe.Props<typeof StackSwiftUIRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
): View.ContainerBuilder<Msg, unknown, any, SwiftUI.NativeNode> => {
  const { root } = getSwiftUIStyles({ recipe: StackSwiftUIRecipe, ...look, props: options })
  const style = { ...root.box, ...root.stack } as never
  const children = options.children ?? []
  return Match.value(root.container).pipe(
    Match.when("row", () => h.row.prop("style", style).children(...children)),
    Match.when("zStack", () => h.zStack.prop("style", style).children(...children)),
    Match.orElse(() => h.stack.prop("style", style).children(...children))
  )
}

export const HStackSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: StackSwiftUIOptions<Msg>
): View.ContainerBuilder<Msg, unknown, any, SwiftUI.NativeNode> =>
  StackSwiftUI(h, look, { align: "center", ...options, direction: "row" })

export const VStackSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: StackSwiftUIOptions<Msg>
): View.ContainerBuilder<Msg, unknown, any, SwiftUI.NativeNode> =>
  StackSwiftUI(h, look, { ...options, direction: "column" })

export const StackItemSwiftUI = <Msg>(
  h: View.WithTags<Msg, unknown, SwiftUI.Elements>,
  look: Look,
  options: Recipe.Props<typeof StackItemSwiftUIRecipe> & {
    readonly children?: ReadonlyArray<View.Input<Msg, unknown>> | undefined
  }
): View.ContainerBuilder<Msg, unknown, any, SwiftUI.NativeNode> => {
  const { root } = getSwiftUIStyles({ recipe: StackItemSwiftUIRecipe, ...look, props: options })
  return h.stack.prop("style", { ...root.box, ...root.stack } as never).children(...(options.children ?? []))
}
