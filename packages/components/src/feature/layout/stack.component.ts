import * as EffectStyle from "@weft/engine-html-css/EffectStyle"
import { StackItemBaseRecipe, StackBaseRecipe } from "./stack.component.recipe.ts"

type Options = Omit<EffectStyle.StyledOptions<typeof StackBaseRecipe>, "direction">

export const Stack = EffectStyle.make(StackBaseRecipe)
export const StackItem = EffectStyle.make(StackItemBaseRecipe)

export const HStack = <E extends EffectStyle.Classable>(element: E, options: Options = {}): EffectStyle.Classed<E> =>
  Stack(element, { align: "center", ...options, direction: "row" })

export const VStack = <E extends EffectStyle.Classable>(element: E, options: Options = {}): EffectStyle.Classed<E> =>
  Stack(element, { ...options, direction: "column" })
