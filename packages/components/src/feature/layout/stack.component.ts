import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import { StackItemBaseRecipe, StackBaseRecipe } from "./stack.component.recipe.ts"

type Options = Omit<EffectUIStyle.StyledOptions<typeof StackBaseRecipe>, "direction">

export const Stack = EffectUIStyle.make(StackBaseRecipe)
export const StackItem = EffectUIStyle.make(StackItemBaseRecipe)

export const HStack = <E extends EffectUIStyle.Classable>(
  element: E,
  options: Options = {}
): EffectUIStyle.Classed<E> => Stack(element, { align: "center", ...options, direction: "row" })

export const VStack = <E extends EffectUIStyle.Classable>(
  element: E,
  options: Options = {}
): EffectUIStyle.Classed<E> => Stack(element, { ...options, direction: "column" })
